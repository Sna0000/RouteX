package com.routex.routex.service;

import com.routex.routex.dto.LocationRequest;
import com.routex.routex.entity.Bus;
import com.routex.routex.entity.BusLocation;
import com.routex.routex.entity.User;
import com.routex.routex.repository.BusLocationRepository;
import com.routex.routex.repository.BusRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class TrackingService {
    private final BusRepository busRepository;
    private final BusLocationRepository locationRepository;
    private final NotificationService notificationService;

    public TrackingService(BusRepository busRepository, BusLocationRepository locationRepository, NotificationService notificationService) {
        this.busRepository = busRepository;
        this.locationRepository = locationRepository;
        this.notificationService = notificationService;
    }

    public BusLocation updateLocation(User driver, LocationRequest request) {
        Bus bus = getDriverBus(driver);
        BusLocation location = new BusLocation();
        location.setBus(bus);
        location.setLatitude(request.latitude());
        location.setLongitude(request.longitude());
        location.setUpdatedAt(LocalDateTime.now());
        notificationService.add(driver, "Bus " + bus.getBusNumber() + " location updated.");
        return locationRepository.save(location);
    }

    public BusLocation getLatestLocation(Long busId) {
        return locationRepository.findTopByBusIdOrderByUpdatedAtDesc(busId)
                .orElseThrow(() -> new IllegalArgumentException("No location has been shared for this bus."));
    }

    public void startTrip(User driver) {
        Bus bus = getDriverBus(driver);
        notificationService.add(driver, "Bus " + bus.getBusNumber() + " trip started.");
    }

    public void endTrip(User driver) {
        Bus bus = getDriverBus(driver);
        notificationService.add(driver, "Bus " + bus.getBusNumber() + " trip ended.");
    }

    private Bus getDriverBus(User driver) {
        if (driver.getAssignedBusId() == null) {
            throw new IllegalArgumentException("No bus is assigned to this driver.");
        }
        return busRepository.findById(driver.getAssignedBusId())
                .orElseThrow(() -> new IllegalArgumentException("Assigned bus not found."));
    }
}
