package com.game.platform.transactionservice.entities.concretes;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Table(name = "Transactions", indexes = @Index(name = "idx_transactions_user_date_id", columnList = "user_id,date,id"))
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaction {
        @Id
        @GeneratedValue(strategy = GenerationType.UUID)
        @Column(name = "id")
        private String id;

        @Column(name = "game_id", nullable = false)
        private String gameId;

        @Column(name = "game_winning", nullable = false)
        private Double gameWinning;

        @Column(name = "date", nullable = false)
        private String date;

        @Column(name = "user_id", nullable = false)
        private String userId;

        @Column(name = "responsible_gaming_warning")
        private Boolean responsibleGamingWarning;
}
