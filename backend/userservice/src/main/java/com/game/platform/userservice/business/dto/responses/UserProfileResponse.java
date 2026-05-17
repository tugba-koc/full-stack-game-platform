package com.game.platform.userservice.business.dto.responses;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserProfileResponse {
        private String userId;
        private String email;
        private String firstName;
        private String lastName;
}

