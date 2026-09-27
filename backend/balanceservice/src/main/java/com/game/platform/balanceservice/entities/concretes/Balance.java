package com.game.platform.balanceservice.entities.concretes;

import java.math.BigDecimal;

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

@Entity
@Table(name = "balances")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Balance {

        @Id
        @GeneratedValue(strategy = GenerationType.UUID)
        private String id;

        @Column(name = "user_id", nullable = false, unique = true, length = 36)
        private String userId;

        @Builder.Default
        @Column(nullable = false, precision = 19, scale = 2)
        private BigDecimal balance = BigDecimal.valueOf(100);
}