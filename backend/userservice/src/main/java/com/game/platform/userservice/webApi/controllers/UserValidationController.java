package com.game.platform.userservice.webApi.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.game.platform.userservice.business.abstracts.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserValidationController {

        private final UserService userService;

        @GetMapping("/{userId}/validate")
        public boolean validateUser(@PathVariable String userId) {
                return userService.existsByUserId(userId);
        }
}