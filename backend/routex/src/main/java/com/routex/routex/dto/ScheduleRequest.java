package com.routex.routex.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalTime;

public record ScheduleRequest(
        @NotNull Long busId,
        @NotNull Long routeId,
        @NotNull LocalTime pickupTime,
        @NotNull LocalTime dropTime,
        @NotBlank String pickupStop,
        @NotBlank String dropStop
) {
}
