package com.game.platform.userservice.business.dto.requests;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "User forget password request")
public class UserForgetPasswordRequest {
    
    @Schema(
            description = "User email address",
            example = "user@example.com",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String email;
    
    @Schema(
            description = "User password",
            example = "Password123",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String password;
    
    @Schema(
            description = "Confirm password",
            example = "Password123",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String confirmPassword;

        @Schema(
            description = "Unique request identifier for tracking",
            example = "req-12345-67890",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String requestId;
}