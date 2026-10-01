package com.game.platform.transactionservice.dataAccess.abstracts;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.game.platform.transactionservice.entities.concretes.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, String> {
        List<Transaction> findByUserIdOrderByDateAsc(String userId);

        List<Transaction> findByUserIdOrderByDateDesc(String userId);
}
