package com.game.platform.userservice.business.concretes;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.game.platform.userservice.business.abstracts.UserService;
import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidationResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;
import com.game.platform.userservice.dataAccess.abstracts.UserRepository;
import com.game.platform.userservice.entities.concretes.User;
import com.game.platform.userservice.security.JwtTokenProvider;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
@RequiredArgsConstructor
public class UserServiceManager implements UserService {
        private final AuthenticationManager authenticationManager;
        private final JwtTokenProvider jwtTokenProvider;
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        // @Override
        // public UserProfileResponse getUserProfile(String userId) {
        //         // TODO: create global exception handler
        //         User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        //         return UserProfileResponse.builder()
        //                         .userId(user.getId())
        //                         .email(user.getEmail())
        //                         .firstName(user.getFirstName())
        //                         .lastName(user.getLastName())
        //                         .build();
        // }

        @Override
        public UserRegisterResponse register(UserRegisterRequest userRegisterRequest) {
                boolean isEmailExist = userRepository.existsByEmail(userRegisterRequest.getEmail());
                if (isEmailExist) {
                        throw new RuntimeException("Email already exists");
                }

                User user = User.builder()
                                .email(userRegisterRequest.getEmail())
                                .firstName(userRegisterRequest.getFirstName())
                                .lastName(userRegisterRequest.getLastName())
                                .password(passwordEncoder.encode(userRegisterRequest.getPassword()))
                                .build();

                userRepository.save(user);

                return UserRegisterResponse.builder()
                                .status("OK")
                                .requestId(userRegisterRequest.getRequestId())
                                .email(user.getEmail())
                                .userId(user.getId())
                                .firstName(user.getFirstName())
                                .lastName(user.getLastName())
                                .build();
        }

        @Override
        public boolean existsByUserId(String userId) {
                return userRepository.existsById(userId);
        }

        @Override
        public UserLoginResponse login(UserLoginRequest authRequest) {
                try {
                        Authentication authentication = authenticationManager.authenticate(
                                        new UsernamePasswordAuthenticationToken(
                                                        authRequest.getEmail(),
                                                        authRequest.getPassword()));

                        String token = jwtTokenProvider.generateToken(authentication);
                        User user = userRepository.findByEmail(authRequest.getEmail()).orElseThrow();

                        return UserLoginResponse.builder()
                                        .status("SUCCESS")
                                        .requestId(authRequest.getRequestId())
                                        .token(token)
                                        .userId(user.getId())
                                        .email(user.getEmail())
                                        .firstName(user.getFirstName())
                                        .lastName(user.getLastName())
                                        .build();
                } catch (Exception e) {
                        log.error("Login failed: {}", e.getMessage());
                        throw new RuntimeException("Invalid credentials");
                }
        }

        @Override
        public TokenValidationResponse validateToken(String token) {
                log.info("Token validation request");

                boolean valid = jwtTokenProvider.validateToken(token);

                if (valid) {
                        String email = jwtTokenProvider.getEmailFromToken(token);
                        String role = jwtTokenProvider.getRoleFromToken(token);

                        return TokenValidationResponse.builder()
                                        .valid(true)
                                        .email(email)
                                        .role(role)
                                        .build();
                }

                return TokenValidationResponse.builder()
                                .valid(false)
                                .build();

        }

}
