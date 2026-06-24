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
@Schema(description = "Token validation response")
public class UserLogoutResponse {
        @Schema(description = "Logout action", example = "SUCCESS")
        private String status;

        @Schema(description = "request id")
        private String requestId;
}
