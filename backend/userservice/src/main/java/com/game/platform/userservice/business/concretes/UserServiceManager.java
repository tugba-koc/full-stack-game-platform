package com.game.platform.userservice.business.concretes;

import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.autoconfigure.WebMvcProperties.Apiversion.Use;
import org.springframework.stereotype.Service;

import com.game.platform.userservice.business.abstracts.UserService;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;
import com.game.platform.userservice.dataAccess.abstracts.UserRepository;
import com.game.platform.userservice.entities.concretes.User;

@Service
public class UserServiceManager implements UserService {
        @Autowired
        private UserRepository userRepository;

        @Override
        public UserProfileResponse getUserProfile(String userId) {
                // TODO: create global exception handler
                User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
                return UserProfileResponse.builder()
                                .userId(user.getId())
                                .email(user.getEmail())
                                .firstName(user.getFirstName())
                                .lastName(user.getLastName())
                                .build();
        }

        @Override
        public UserRegisterResponse register(UserRegisterRequest userRegisterRequest) {
                boolean isEmailExist = userRepository.existsByEmail(userRegisterRequest.getEmail());
                if (isEmailExist) {
                        throw new RuntimeException("Email already exists");
                }

                // TODO: add password encoder
                User user = User.builder()
                                .email(userRegisterRequest.getEmail())
                                .firstName(userRegisterRequest.getFirstName())
                                .lastName(userRegisterRequest.getLastName())
                                .password(userRegisterRequest.getPassword())
                                .build();

                userRepository.save(user);

                return UserRegisterResponse.builder()
                                .status("OK")
                                .requestId(userRegisterRequest.getRequestId())
                                .build();
        }

        @Override
        public boolean existsByUserId(String userId) {
                return userRepository.existsById(userId);
        }

                
}
