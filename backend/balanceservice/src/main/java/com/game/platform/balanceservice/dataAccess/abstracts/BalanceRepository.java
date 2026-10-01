package com.game.platform.balanceservice.dataAccess.abstracts;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.game.platform.balanceservice.entities.concretes.Balance;

public interface BalanceRepository extends JpaRepository<Balance, String> {
        Optional<Balance> findByUserId(String userId);
}