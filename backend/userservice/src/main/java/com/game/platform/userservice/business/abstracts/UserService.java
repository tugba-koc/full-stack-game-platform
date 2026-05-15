package com.game.platform.userservice.business.abstracts;

public interface UserService {
    UserProfileResponse getUserProfile(String userId);
    UserResponse register(UserRegisterRequest userRegisterRequest);
}
