package com.game.platform.userservice.business.dto.responses;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(description = "User profile information")
public class UserProfileResponse {
    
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