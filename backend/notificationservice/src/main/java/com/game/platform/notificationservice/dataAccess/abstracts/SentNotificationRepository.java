package com.game.platform.notificationservice.dataAccess.abstracts;

import org.springframework.data.jpa.repository.JpaRepository;

import com.game.platform.notificationservice.entities.concretes.SentNotification;

public interface SentNotificationRepository extends JpaRepository<SentNotification, String> {
}
