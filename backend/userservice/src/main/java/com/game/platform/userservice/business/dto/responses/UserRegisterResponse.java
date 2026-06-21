package com.game.platform.userservice.business.dto.responses;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserRegisterResponse {
    private String status;
    private String requestId;
    private String userId;
    private String email;
    private String firstName;
    private String lastName;

}
