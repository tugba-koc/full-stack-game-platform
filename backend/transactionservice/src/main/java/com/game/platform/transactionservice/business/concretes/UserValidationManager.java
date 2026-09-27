package com.game.platform.transactionservice.business.concretes;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.reactive.function.client.WebClient;

import com.game.platform.transactionservice.business.abstracts.UserValidationService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserValidationManager implements UserValidationService {
        private final WebClient userServiceWebClient;

        @Override
        public String getUserIdFromToken(String authorizationHeader) {
                if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Bearer token is required");
                }

                String token = authorizationHeader.substring(7);
                TokenValidationResponse response = userServiceWebClient.post()
                                .uri(uriBuilder -> uriBuilder
                                                .path("/api/auth/user/validate")
                                                .queryParam("token", token)
                                                .build())
                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                .retrieve()
                                .bodyToMono(TokenValidationResponse.class)
                                .block();

                if (response == null || !response.valid() || response.userId() == null) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Token is invalid");
                }

                return response.userId();
        }

        private record TokenValidationResponse(boolean valid, String userId) {
        }
}
