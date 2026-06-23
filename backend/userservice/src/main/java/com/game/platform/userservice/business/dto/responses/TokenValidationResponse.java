package com.game.platform.userservice.business.dto.responses;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(description = "Token validation response")
public class TokenValidationResponse {
    
    @Schema(
            description = "Email of token owner",
            example = "user@example.com"
    )
    private String email;
    
    @Schema(
            description = "User role",
            example = "USER",
            allowableValues = {"USER", "ADMIN"}
    )
    private String role;
    
    @Schema(
            description = "Token validity status",
            example = "true"
    )
    private boolean valid;
}