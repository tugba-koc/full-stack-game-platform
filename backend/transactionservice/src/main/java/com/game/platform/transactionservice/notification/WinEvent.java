package com.game.platform.transactionservice.notification;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "pending_win_events")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class WinEvent {
        @Id
        private String id;

        @Column(nullable = false)
        private String winnerEmail;

        @Column(length = 512)
        private String winnerName;

        private String gameName;

        public WinEvent(String id, String winnerEmail) {
                this.id = id;
                this.winnerEmail = winnerEmail;
        }

        public WinEvent(String id, String winnerEmail, String winnerName, String gameName) {
                this(id, winnerEmail);
                this.winnerName = winnerName;
                this.gameName = gameName;
        }
}
