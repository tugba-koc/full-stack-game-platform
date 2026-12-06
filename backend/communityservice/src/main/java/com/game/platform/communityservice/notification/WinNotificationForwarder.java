package com.game.platform.communityservice.notification;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.amqp.rabbit.connection.CorrelationData;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.rabbit.retry.MessageRecoverer;
import org.springframework.amqp.rabbit.retry.RejectAndDontRequeueRecoverer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.annotation.Transactional;

import com.game.platform.communityservice.dataAccess.abstracts.CommunityRepository;
import com.game.platform.communityservice.entities.concretes.Community;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class WinNotificationForwarder {
        private final CommunityRepository communityRepository;
        private final RabbitTemplate rabbitTemplate;

        @Bean
        Queue winQueue() {
                return QueueBuilder.durable("game.wins").ttl(6 * 60 * 60 * 1000).deadLetterExchange("")
                                .deadLetterRoutingKey("game.wins.dead").build();
        }

        @Bean
        Queue winDeadQueue() {
                return QueueBuilder.durable("game.wins.dead").build();
        }

        @Bean
        Queue notificationQueue() {
                return QueueBuilder.durable("game.notifications").deadLetterExchange("")
                                .deadLetterRoutingKey("game.notifications.dead").build();
        }

        @Bean
        Queue notificationDeadQueue() {
                return QueueBuilder.durable("game.notifications.dead").build();
        }

        @Bean
        MessageRecoverer messageRecoverer() {
                return new RejectAndDontRequeueRecoverer();
        }

        @RabbitListener(queues = "game.wins")
        @Transactional(readOnly = true)
        public void forward(String event) throws Exception {
                String[] parts = event.split("\n", -1);
                boolean enriched = parts.length == 5 && parts[0].equals("v2");
                if (!enriched && parts.length != 2) {
                        throw new IllegalArgumentException("Invalid win event");
                }
                String eventId = parts[enriched ? 1 : 0];
                String winner = parts[enriched ? 2 : 1]; // winner email
                if (eventId.isBlank() || winner.isBlank()) {
                        throw new IllegalArgumentException("Invalid win event");
                }
                if (enriched && (decode(parts[3]).isBlank() || decode(parts[4]).isBlank())) {
                        throw new IllegalArgumentException("Invalid win event details");
                }

                Map<String, Set<String>> recipients = new LinkedHashMap<>();
                for (Community community : communityRepository.findAllByOwnerOrAcceptedMember(winner)) {
                        for (String email : community.getAcceptedMembers()) {
                                String recipient = email.trim().toLowerCase(Locale.ROOT);
                                if (recipient.isEmpty() || recipient.equalsIgnoreCase(winner)) {
                                        continue;
                                }
                                if (recipient.contains("\n") || recipient.contains("\r")) {
                                        throw new IllegalArgumentException("Invalid recipient email");
                                }
                                if (enriched && (community.getCommunityName() == null
                                                || community.getCommunityName().isBlank())) {
                                        throw new IllegalStateException("Community name is missing");
                                }
                                recipients.computeIfAbsent(recipient, ignored -> new LinkedHashSet<>());
                                if (enriched) {
                                        recipients.get(recipient).add(community.getCommunityName());
                                }
                        }
                }
                if (enriched) {
                        for (var recipient : recipients.entrySet()) {
                                String message = "v2\n" + eventId + "\n" + parts[3] + "\n" + parts[4]
                                                + "\n" + encode(String.join(", ", recipient.getValue()))
                                                + "\n" + recipient.getKey();
                                publish(eventId, message);
                        }
                } else if (!recipients.isEmpty()) {
                        publish(eventId, event + "\n" + String.join("\n", recipients.keySet()));
                }
        }

        private void publish(String eventId, String message) throws Exception {
                CorrelationData correlation = new CorrelationData(eventId);
                rabbitTemplate.convertAndSend("", "game.notifications", message, correlation);
                CorrelationData.Confirm confirm = correlation.getFuture().get(10, TimeUnit.SECONDS);
                if (!confirm.isAck() || correlation.getReturned() != null) {
                        throw new IllegalStateException("RabbitMQ did not accept notification: " + confirm.getReason());
                }
        }

        private String encode(String value) {
                return Base64.getEncoder().encodeToString(value.getBytes(StandardCharsets.UTF_8));
        }

        private String decode(String value) {
                return new String(Base64.getDecoder().decode(value), StandardCharsets.UTF_8);
        }
}
