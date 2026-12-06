package com.game.platform.notificationservice.config;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.rabbit.retry.MessageRecoverer;
import org.springframework.amqp.rabbit.retry.RejectAndDontRequeueRecoverer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitConfig {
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
}
