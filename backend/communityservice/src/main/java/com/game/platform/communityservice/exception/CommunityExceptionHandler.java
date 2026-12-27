package com.game.platform.communityservice.exception;

import com.game.platform.common.error.ApiError;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.reactive.function.client.WebClientException;

@RestControllerAdvice
@Order(0)
@Slf4j
public class CommunityExceptionHandler {
        @ExceptionHandler(WebClientException.class)
        public ResponseEntity<ApiError> handleUserServiceException(WebClientException exception) {
                ApiError error = ApiError.create(HttpStatus.BAD_GATEWAY,
                                "Could not verify the invited user. Please try again.");
                log.warn("Community request could not reach the user service: errorId={}", error.errorId(), exception);
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(error);
        }
}
