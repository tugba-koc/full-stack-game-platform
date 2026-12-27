package com.game.platform.userservice.webApi.controllers;

import java.util.List;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.game.platform.userservice.business.abstracts.UserService;
import com.game.platform.userservice.business.dto.requests.UserForgetPasswordRequest;
import com.game.platform.userservice.business.dto.requests.FriendInvitationRequest;
import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidityResponse;
import com.game.platform.userservice.business.dto.responses.UserForgetPasswordResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserLogoutResponse;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;
import com.game.platform.userservice.security.JwtTokenProvider;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth/user")
@AllArgsConstructor
@Slf4j
@Tag(name = "Authentication", description = "User login, registration and token validation")
public class UserController {

    private final UserService userService;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    @Operation(summary = "User login", description = "Authenticate user with email and password")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Login successful, token returned"),
    })
    public ResponseEntity<UserLoginResponse> login(@RequestBody UserLoginRequest authRequest) {
        return ResponseEntity.ok(userService.login(authRequest));
    }

    @PostMapping("/register")
    @Operation(summary = "User registration", description = "Register a new user account")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Registration successful, token returned"),
    })
    public ResponseEntity<UserRegisterResponse> register(@Valid @RequestBody UserRegisterRequest registerRequest) {
        log.info("Registering new user: {}", registerRequest.getEmail());
        return ResponseEntity.ok(userService.register(registerRequest));
    }

    @PostMapping("/validate")
    @Operation(summary = "Validate JWT token", description = "Return whether the JWT token is valid", security = @SecurityRequirement(name = "Bearer Authentication"))
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Token validation result"),
    })
    public TokenValidityResponse validateToken(@RequestParam String token) {
        log.info("✅ Validating token");
        return new TokenValidityResponse(userService.validateToken(token).isValid());
    }

    @PostMapping("/forgot-password")
    @Operation(summary = "Forget password", description = "forget password")
    @ApiResponses(value = {
    })
    public ResponseEntity<UserForgetPasswordResponse> forgetPassword(
            @Valid @RequestBody UserForgetPasswordRequest forgetPasswordRequest) {
        return ResponseEntity.ok(userService.forgetPassword(forgetPasswordRequest));
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout action", description = "logout")
    public ResponseEntity<UserLogoutResponse> logout(@Valid @RequestBody String requestId,
            @RequestHeader String token) {
        return ResponseEntity.ok(userService.logout(requestId));
    }

    @GetMapping("/user-info")
    @Operation(summary = "Get current user", description = "Retrieve information about the currently authenticated user", security = @SecurityRequirement(name = "Bearer Authentication"))
    public ResponseEntity<UserProfileResponse> getCurrentUser(
            @RequestHeader("Authorization") String authorizationHeader) {
        String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
        if (token == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
        }
        log.info("Request is coming to user-info");
        return ResponseEntity.ok(userService.getCurrentUser(token));
    }

    @DeleteMapping("/account")
    @Operation(summary = "Delete current user account", security = @SecurityRequirement(name = "Bearer Authentication"))
    public ResponseEntity<Void> deleteAccount(
            @RequestHeader("Authorization") String authorizationHeader) {
        String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
        if (token == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
        }
        userService.deleteAccount(token);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/profiles")
    @Operation(summary = "Get profiles for a list of email addresses", security = @SecurityRequirement(name = "Bearer Authentication"))
    public List<UserProfileResponse> getProfiles(@RequestBody List<String> emails) {
        if (emails == null || emails.size() > 100
                || emails.stream().anyMatch(email -> email == null || email.isBlank())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Provide between 1 and 100 email addresses");
        }
        log.info("user-service: Fetching profiles for emails: {}", emails);
        return userService.getProfilesByEmails(emails);
    }

    @PostMapping("/invitations")
    @Operation(summary = "Send a friend invitation", description = "Send a game platform invitation email to a friend")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<Void> sendFriendInvitation(
            @Valid @RequestBody FriendInvitationRequest invitationRequest,
            @RequestHeader("Authorization") String authorizationHeader) {
        String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
        if (token == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
        }

        log.info("Preparing to send friend invitation to {}", invitationRequest.email());

        String inviterEmail = jwtTokenProvider.getEmailFromToken(token);
        log.info("Sending friend invitation from {} to {}", inviterEmail, invitationRequest.email());
        userService.sendFriendInvitation(inviterEmail, invitationRequest.email());
        log.info("Friend invitation sent to {}", invitationRequest.email());
        return ResponseEntity.noContent().build();
    }
}