package com.game.platform.transactionservice.notification;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.concurrent.TimeUnit;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.rabbit.connection.CorrelationData;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.Scheduled;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class WinEventPublisher {
        private final WinEventRepository repository;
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

        @Scheduled(fixedDelayString = "${app.notifications.publish-delay-ms:10000}")
        public void publishPending() {
                for (WinEvent event : repository.findAll()) {
                        CorrelationData correlation = new CorrelationData(event.getId());
                        try {
                                String message = event.getId() + "\n" + event.getWinnerEmail();
                                if (event.getWinnerName() != null && event.getGameName() != null) {
                                        message = "v2\n" + message + "\n" + encode(event.getWinnerName())
                                                        + "\n" + encode(event.getGameName());
                                } else if (event.getWinnerName() == null && event.getGameName() == null) {
                                        log.warn("Publishing legacy win event {} without winner or game name", event.getId());
                                } else {
                                        throw new IllegalStateException("Incomplete win event details");
                                }
                                rabbitTemplate.convertAndSend("", "game.wins",
                                                message, correlation);
                                CorrelationData.Confirm confirm = correlation.getFuture().get(10, TimeUnit.SECONDS);
                                if (!confirm.isAck() || correlation.getReturned() != null) {
                                        throw new IllegalStateException("RabbitMQ did not accept win event: "
                                                        + confirm.getReason());
                                }
                                repository.delete(event);
                        } catch (InterruptedException exception) {
                                Thread.currentThread().interrupt();
                                log.error("Win event publishing interrupted", exception);
                                return;
                        } catch (Exception exception) {
                                log.error("Could not publish win event {}", event.getId(), exception);
                                return;
                        }
                }
        }

        private String encode(String value) {
                return Base64.getEncoder().encodeToString(value.getBytes(StandardCharsets.UTF_8));
        }
}
