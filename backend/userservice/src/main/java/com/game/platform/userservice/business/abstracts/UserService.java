package com.game.platform.userservice.business.abstracts;

import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidationResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;

public interface UserService {
    UserRegisterResponse register(UserRegisterRequest userRegisterRequest);
    UserLoginResponse login(UserLoginRequest userLoginRequest);
    boolean existsByUserId(String userId);
    TokenValidationResponse validateToken(String token);
}
