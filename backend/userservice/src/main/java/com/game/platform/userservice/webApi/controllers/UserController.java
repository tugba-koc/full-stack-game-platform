package com.game.platform.userservice.webApi.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.game.platform.userservice.business.abstracts.UserService;
import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidationResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/auth/user")
@AllArgsConstructor
@Slf4j
public class UserController {
    private final UserService userService;
    // @GetMapping("/{userId}") // TODO: move it to profile service
    // @CrossOrigin(exposedHeaders = {"Access-Control-Allow-Origin",
    // "Access-Control-Allow-Credentials"})
    // public ResponseEntity<UserProfileResponse> getUserProfile(@PathVariable
    // String userId) {
    // return ResponseEntity.ok(userService.getUserProfile(userId));
    // }

    @PostMapping("/login")
    public ResponseEntity<UserLoginResponse> login(@RequestBody UserLoginRequest authRequest) {
        return ResponseEntity.ok(userService.login(authRequest));
    }

    @PostMapping("/register")
    public ResponseEntity<UserRegisterResponse> register(@RequestBody UserRegisterRequest registerRequest) {
        return ResponseEntity.ok(userService.register(registerRequest));
    }

    @PostMapping("/validate")
    public TokenValidationResponse validateToken(@RequestParam String token) {
        return userService.validateToken(token);
    }

}
