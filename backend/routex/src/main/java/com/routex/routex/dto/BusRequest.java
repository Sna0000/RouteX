package com.routex.routex.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record BusRequest(
        @NotBlank String busNumber,
        @NotBlank String registrationNumber,
        @NotBlank String model,
        @Min(1) int capacity,
        Long driverId,
        String driverName,
        String driverContact,
        @NotBlank String status
) {
}
