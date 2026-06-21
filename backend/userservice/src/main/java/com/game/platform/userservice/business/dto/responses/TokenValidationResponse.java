package com.game.platform.userservice.business.dto.responses;

import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TokenValidationResponse {
        private String email;
        private String role;
        private boolean valid;
}
