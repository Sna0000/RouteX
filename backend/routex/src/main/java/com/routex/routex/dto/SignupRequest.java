package com.routex.routex.dto;

import com.routex.routex.entity.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SignupRequest(
        @NotBlank String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 6) String password,
        String phone,
        @NotNull User.Role role,
        Long assignedBusId,
        Long linkedStudentId
) {
}
