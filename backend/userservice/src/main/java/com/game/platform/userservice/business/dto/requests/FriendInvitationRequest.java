package com.game.platform.userservice.business.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record FriendInvitationRequest(
                @NotBlank(message = "Email is required") @Email(message = "Email should be valid") String email) {
}