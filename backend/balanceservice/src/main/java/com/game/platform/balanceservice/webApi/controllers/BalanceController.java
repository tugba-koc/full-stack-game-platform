package com.game.platform.balanceservice.webApi.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.game.platform.balanceservice.business.abstracts.BalanceService;
import com.game.platform.balanceservice.business.abstracts.UserValidationService;
import com.game.platform.balanceservice.dto.requests.PostBalanceRequest;
import com.game.platform.balanceservice.dto.responses.GetBalanceResponse;
import com.game.platform.balanceservice.dto.responses.PostBalanceResponse;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/v1/balance")
@AllArgsConstructor
public class BalanceController {
    private final BalanceService balanceService;
    private final UserValidationService userValidationService;

    @GetMapping
    @CrossOrigin(exposedHeaders = { "Access-Control-Allow-Origin", "Access-Control-Allow-Credentials" })
    public ResponseEntity<GetBalanceResponse> getBalance(@RequestHeader("Authorization") String authorizationHeader) {
        String userId = userValidationService.getUserIdFromToken(authorizationHeader);
        return ResponseEntity.ok(balanceService.getBalance(userId));
    }

    @PostMapping("/post")
    public ResponseEntity<PostBalanceResponse> postBalance(
            @RequestHeader("Authorization") String authorizationHeader,
            @Valid @RequestBody PostBalanceRequest postBalanceRequest) {
        String userId = userValidationService.getUserIdFromToken(authorizationHeader);
        return ResponseEntity.ok(balanceService.postBalance(userId, postBalanceRequest));
    }
}
