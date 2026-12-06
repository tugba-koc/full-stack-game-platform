package com.game.platform.transactionservice.notification;

import org.springframework.data.jpa.repository.JpaRepository;

public interface WinEventRepository extends JpaRepository<WinEvent, String> {
}
