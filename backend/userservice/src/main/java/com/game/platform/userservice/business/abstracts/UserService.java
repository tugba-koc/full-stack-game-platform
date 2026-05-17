package com.game.platform.userservice.business.abstracts;

import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;

public interface UserService {
    UserProfileResponse getUserProfile(String userId);
    UserRegisterResponse register(UserRegisterRequest userRegisterRequest);
    boolean existsByUserId(String userId);
}
