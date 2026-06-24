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
@Schema(description = "User forget password response")
public class UserForgetPasswordResponse {

        @Schema(description = "Email of token owner", example = "user@example.com")
        private String email;

        @Schema(description = "Status", example = "SUCCESS")
        private String status;
}
