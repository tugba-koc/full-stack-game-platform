package com.game.platform.userservice.business.dto.requests;

import java.util.Set;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UserInterestsRequest(
        @NotNull Set<@NotBlank @Size(max = 80) String> interests) {
}