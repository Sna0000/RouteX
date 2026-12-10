package com.routex.routex.repository;

import com.routex.routex.entity.BusLocation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface BusLocationRepository extends JpaRepository<BusLocation, Long> {
    Optional<BusLocation> findTopByBusIdOrderByUpdatedAtDesc(Long busId);
}
