package com.game.platform.userservice.business.dto.responses;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserLoginResponse {
    private String status;
    private String requestId;
    private String token; // may be httponly
    private String userId;
    private String email;
    private String firstName;
    private String lastName;
}
