package com.game.platform.transactionservice.responsiblegaming;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;

public interface LossStreakRepository extends JpaRepository<LossStreak, String> {
        @Modifying
        @Query(value = "INSERT INTO responsible_gaming_loss_streaks (user_id, consecutive_losses) "
                        + "VALUES (:userId, 0) ON CONFLICT (user_id) DO NOTHING", nativeQuery = true)
        void createIfMissing(@Param("userId") String userId);

        @Lock(LockModeType.PESSIMISTIC_WRITE)
        @Query("select s from LossStreak s where s.userId = :userId")
        Optional<LossStreak> findForUpdate(@Param("userId") String userId);
}
