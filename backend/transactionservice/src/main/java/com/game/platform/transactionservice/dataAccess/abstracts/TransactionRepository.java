package com.game.platform.transactionservice.dataAccess.abstracts;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.game.platform.transactionservice.entities.concretes.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, String> {
        List<Transaction> findByUserIdOrderByDateAsc(String userId);

        List<Transaction> findByUserIdOrderByDateDesc(String userId);

        Page<Transaction> findByUserId(String userId, Pageable pageable);

        long countByUserIdAndGameWinningGreaterThan(String userId, Double amount);

        @Query("select coalesce(max(t.gameWinning), 0.0) from Transaction t where t.userId = :userId")
        Double findMaxWinningByUserId(@Param("userId") String userId);

        @Query("""
                        select coalesce(sum(t.gameWinning -
                            case when t.gameId = :lottoGameId then :lottoFee else :otherFee end), 0.0)
                        from Transaction t
                        where t.userId = :userId
                          and (t.date > :date or (t.date = :date and t.id > :id))
                        """)
        Double sumNetChangeAfter(@Param("userId") String userId, @Param("date") String date,
                        @Param("id") String id, @Param("lottoGameId") String lottoGameId,
                        @Param("lottoFee") Double lottoFee, @Param("otherFee") Double otherFee);

        Optional<Transaction> findByIdAndUserId(String id, String userId);
}
