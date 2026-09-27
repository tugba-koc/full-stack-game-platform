package com.game.platform.balanceservice.dataAccess.abstracts;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.game.platform.balanceservice.entities.concretes.Balance;

@Repository
public interface BalanceRepository extends JpaRepository<Balance, String> {
        Optional<Balance> findByUserId(String userId);
}