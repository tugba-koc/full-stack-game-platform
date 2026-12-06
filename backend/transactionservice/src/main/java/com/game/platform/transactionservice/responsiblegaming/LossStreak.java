package com.game.platform.transactionservice.responsiblegaming;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "responsible_gaming_loss_streaks")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class LossStreak {
        @Id
        private String userId;

        @Column(nullable = false)
        private int consecutiveLosses;

        void setConsecutiveLosses(int consecutiveLosses) {
                this.consecutiveLosses = consecutiveLosses;
        }
}
