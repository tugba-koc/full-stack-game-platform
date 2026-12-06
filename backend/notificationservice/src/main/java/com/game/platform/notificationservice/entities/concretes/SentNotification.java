package com.game.platform.notificationservice.entities.concretes;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "sent_notifications")
public class SentNotification {
        @Id
        private String id;

        @Column(nullable = false)
        private String recipient;

        protected SentNotification() {
        }

        public SentNotification(String id, String recipient) {
                this.id = id;
                this.recipient = recipient;
        }
}
