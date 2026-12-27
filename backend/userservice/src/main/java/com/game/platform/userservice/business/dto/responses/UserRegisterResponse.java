package com.game.platform.userservice.business.dto.responses;

import io.swagger.v3.oas.annotations.media.Schema;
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
    
}