package com.game.platform.userservice.business.abstracts;

import java.util.List;

import com.game.platform.userservice.business.dto.requests.UserForgetPasswordRequest;
import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidationResponse;
import com.game.platform.userservice.business.dto.responses.UserForgetPasswordResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserLogoutResponse;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;

public interface UserService {
    UserRegisterResponse register(UserRegisterRequest userRegisterRequest);

    UserLoginResponse login(UserLoginRequest userLoginRequest);

    boolean existsByUserId(String userId);

    TokenValidationResponse validateToken(String token);

    UserForgetPasswordResponse forgetPassword(UserForgetPasswordRequest forgetPasswordRequest);

    UserLogoutResponse logout(String requestId);

    UserProfileResponse getCurrentUser(String token);

    void deleteAccount(String token);

    List<UserProfileResponse> getProfilesByEmails(List<String> emails);

    void sendFriendInvitation(String inviterEmail, String recipientEmail);
}
