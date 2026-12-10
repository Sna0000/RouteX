package com.routex.routex.dto;

import jakarta.validation.constraints.NotBlank;

public record RouteRequest(
        @NotBlank String routeName,
        @NotBlank String startingPoint,
        @NotBlank String destination
) {
}
