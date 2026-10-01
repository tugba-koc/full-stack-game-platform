package com.game.platform.communityservice.exception;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MissingRequestHeaderException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.reactive.function.client.WebClientException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import lombok.extern.slf4j.Slf4j;

@RestControllerAdvice
@Slf4j
public class CommunityExceptionHandler {

        @ExceptionHandler(ResponseStatusException.class)
        public ResponseEntity<Map<String, String>> handleResponseStatusException(
                        ResponseStatusException exception) {
                String message = exception.getReason() == null ? "Request failed" : exception.getReason();
                return ResponseEntity.status(exception.getStatusCode())
                                .body(Map.of("errorMessage", message));
        }

        @ExceptionHandler(MethodArgumentNotValidException.class)
        public ResponseEntity<Map<String, String>> handleValidationException(
                        MethodArgumentNotValidException exception) {
                String message = exception.getBindingResult().getAllErrors().stream()
                                .map(error -> error.getDefaultMessage())
                                .filter(error -> error != null && !error.isBlank())
                                .findFirst()
                                .orElse("Invalid request");
                return ResponseEntity.badRequest().body(Map.of("errorMessage", message));
        }

        @ExceptionHandler(MissingRequestHeaderException.class)
        public ResponseEntity<Map<String, String>> handleMissingRequestHeader(
                        MissingRequestHeaderException exception) {
                return ResponseEntity.badRequest()
                                .body(Map.of("errorMessage", "Required request header is missing"));
        }

        @ExceptionHandler(HttpMessageNotReadableException.class)
        public ResponseEntity<Map<String, String>> handleUnreadableRequest(
                        HttpMessageNotReadableException exception) {
                return ResponseEntity.badRequest()
                                .body(Map.of("errorMessage", "Request body is invalid"));
        }

        @ExceptionHandler(WebClientException.class)
        public ResponseEntity<Map<String, String>> handleUserServiceException(WebClientException exception) {
                log.warn("Community request could not reach the user service", exception);
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                                .body(Map.of("errorMessage", "Could not verify the invited user. Please try again."));
        }

        @ExceptionHandler(Exception.class)
        public ResponseEntity<Map<String, String>> handleUnexpectedException(Exception exception) {
                log.error("Unexpected community service error", exception);
                return ResponseEntity.internalServerError()
                                .body(Map.of("errorMessage", "Something went wrong. Please try again."));
        }
}