package com.routex.routex.service;

import com.routex.routex.entity.Notification;
import com.routex.routex.entity.User;
import com.routex.routex.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {
    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public List<Notification> getForUser(User user) {
        return notificationRepository.findByUserIdOrderByDateTimeDesc(user.getId());
    }

    public Notification markRead(Long id, User user) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Notification not found."));
        if (!notification.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("You cannot update this notification.");
        }
        notification.setRead(true);
        return notificationRepository.save(notification);
    }

    public void add(User user, String message) {
        Notification notification = new Notification();
        notification.setUser(user);
        notification.setMessage(message);
        notification.setDateTime(LocalDateTime.now());
        notification.setRead(false);
        notificationRepository.save(notification);
    }
}
