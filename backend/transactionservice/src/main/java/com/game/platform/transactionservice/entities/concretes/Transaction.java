package com.game.platform.transactionservice.entities.concretes;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Table(name="Transactions")
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaction {
        @Id
        @GeneratedValue(strategy = GenerationType.UUID)
        @Column(name="id")
        private String id;

        @Column(name="description", nullable = false)
        private String description;

        @Column(name="amount", nullable = false)
        private Double amount;

        @Column(name="date", nullable = false)
        private String date;

        @Column(name="user_id", nullable = false)
        private String userId;
}
