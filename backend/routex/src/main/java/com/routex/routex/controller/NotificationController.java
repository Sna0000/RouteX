package com.routex.routex.controller;

import com.routex.routex.entity.Notification;
import com.routex.routex.entity.User;
import com.routex.routex.service.AuthService;
import com.routex.routex.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    private final NotificationService notificationService;
    private final AuthService authService;

    public NotificationController(NotificationService notificationService, AuthService authService) {
        this.notificationService = notificationService;
        this.authService = authService;
    }

    @GetMapping
    public List<Notification> getNotifications(Authentication authentication) {
        return notificationService.getForUser(getUser(authentication));
    }

    @PutMapping("/{id}/read")
    public Notification markRead(@PathVariable Long id, Authentication authentication) {
        return notificationService.markRead(id, getUser(authentication));
    }

    @PutMapping("/read-all")
    public ResponseEntity<String> markAllRead(Authentication authentication) {
        User user = getUser(authentication);
        notificationService.getForUser(user).forEach(notification -> {
            if (!notification.isRead()) {
                notificationService.markRead(notification.getId(), user);
            }
        });
        return ResponseEntity.ok("Notifications marked as read.");
    }

    private User getUser(Authentication authentication) {
        return authService.findByEmail(authentication.getName());
    }
}
