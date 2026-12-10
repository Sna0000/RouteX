package com.routex.routex.dto;

import jakarta.validation.constraints.NotBlank;

public record ProfileRequest(@NotBlank String name, String phone) {
}
