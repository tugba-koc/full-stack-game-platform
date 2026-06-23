package com.game.platform.userservice.business.dto.responses;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(description = "User registration response")
public class UserRegisterResponse {
    
    @Schema(
            description = "Response status",
            example = "success",
            allowableValues = {"success", "failure"}
    )
    private String status;
    
    @Schema(
            description = "Unique request identifier for tracking",
            example = "req-12345-67890"
    )
    private String requestId;
    
    @Schema(
            description = "User unique identifier",
            example = "user-123456"
    )
    private String userId;
    
    @Schema(
            description = "User email address",
            example = "user@example.com"
    )
    private String email;
    
    @Schema(
            description = "User first name",
            example = "John"
    )
    private String firstName;
    
    @Schema(
            description = "User last name",
            example = "Doe"
    )
    private String lastName;
}