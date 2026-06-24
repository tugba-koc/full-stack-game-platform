package com.game.platform.userservice.webApi.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.game.platform.userservice.business.abstracts.UserService;
import com.game.platform.userservice.business.dto.requests.UserForgetPasswordRequest;
import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidationResponse;
import com.game.platform.userservice.business.dto.responses.UserForgetPasswordResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserLogoutResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/auth/user")
@AllArgsConstructor
@Slf4j
@Tag(name = "Authentication", description = "User login, registration and token validation")
public class UserController {
    
    private final UserService userService;

    @PostMapping("/login")
    @Operation(summary = "User login", description = "Authenticate user with email and password")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Login successful, token returned"),
            @ApiResponse(responseCode = "401", description = "Invalid credentials"),
            @ApiResponse(responseCode = "400", description = "Invalid request"),
            @ApiResponse(responseCode = "500", description = "Server error")
    })
    public ResponseEntity<UserLoginResponse> login(@RequestBody UserLoginRequest authRequest) {
        log.info("Login attempt for user: {}", authRequest.getEmail());
        log.info("Login attempt for user: {}", authRequest.getRequestId());
        log.info("Login attempt for user: {}", authRequest.getPassword());
        return ResponseEntity.ok(userService.login(authRequest));
    }

    @PostMapping("/register")
    @Operation(summary = "User registration", description = "Register a new user account")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Registration successful, token returned"),
            @ApiResponse(responseCode = "400", description = "Invalid request or user already exists"),
            @ApiResponse(responseCode = "500", description = "Server error")
    })
    public ResponseEntity<UserRegisterResponse> register(@Valid @RequestBody UserRegisterRequest registerRequest) {
        log.info("Registering new user: {}", registerRequest.getEmail());
        return ResponseEntity.ok(userService.register(registerRequest));
    }

    @PostMapping("/validate")
    @Operation(
            summary = "Validate JWT token",
            description = "Validate JWT token and return token information",
            security = @SecurityRequirement(name = "Bearer Authentication")
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Token validation result"),
            @ApiResponse(responseCode = "401", description = "Token is invalid or expired"),
            @ApiResponse(responseCode = "400", description = "Token parameter missing")
    })
    public TokenValidationResponse validateToken(@RequestParam String token) {
        log.info("✅ Validating token");
        return userService.validateToken(token);
    }

    @PostMapping("/forgot-password")
    @Operation(summary = "Forget password", description = "forget password")
    @ApiResponses(value = {
    })
    public ResponseEntity<UserForgetPasswordResponse> forgetPassword(@Valid @RequestBody UserForgetPasswordRequest forgetPasswordRequest) {
        return ResponseEntity.ok(userService.forgetPassword(forgetPasswordRequest));
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout action", description = "logout")
    public ResponseEntity<UserLogoutResponse> logout(@Valid @RequestBody String requestId) {
        return ResponseEntity.ok(userService.logout(requestId));
    }
}