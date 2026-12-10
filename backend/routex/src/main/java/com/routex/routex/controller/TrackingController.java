package com.routex.routex.controller;

import com.routex.routex.dto.LocationRequest;
import com.routex.routex.entity.BusLocation;
import com.routex.routex.entity.User;
import com.routex.routex.service.AuthService;
import com.routex.routex.service.TrackingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tracking")
public class TrackingController {
    private final TrackingService trackingService;
    private final AuthService authService;

    public TrackingController(TrackingService trackingService, AuthService authService) {
        this.trackingService = trackingService;
        this.authService = authService;
    }

    @GetMapping("/buses/{busId}")
    public BusLocation getLatestLocation(@PathVariable Long busId) {
        return trackingService.getLatestLocation(busId);
    }

    @PostMapping("/start")
    @PreAuthorize("hasRole('DRIVER')")
    public ResponseEntity<String> startTrip(Authentication authentication) {
        trackingService.startTrip(getUser(authentication));
        return ResponseEntity.ok("Trip started.");
    }

    @PostMapping("/location")
    @PreAuthorize("hasRole('DRIVER')")
    public BusLocation updateLocation(@Valid @RequestBody LocationRequest request, Authentication authentication) {
        return trackingService.updateLocation(getUser(authentication), request);
    }

    @PostMapping("/end")
    @PreAuthorize("hasRole('DRIVER')")
    public ResponseEntity<String> endTrip(Authentication authentication) {
        trackingService.endTrip(getUser(authentication));
        return ResponseEntity.ok("Trip ended.");
    }

    private User getUser(Authentication authentication) {
        return authService.findByEmail(authentication.getName());
    }
}
