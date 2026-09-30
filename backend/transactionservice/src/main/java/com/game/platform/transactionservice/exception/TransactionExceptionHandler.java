package com.game.platform.transactionservice.exception;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class TransactionExceptionHandler {

        @ExceptionHandler(IllegalArgumentException.class)
        public ResponseEntity<Map<String, String>> handleIllegalArgumentException(
                        IllegalArgumentException exception) {
                return ResponseEntity.badRequest()
                                .body(Map.of("errorMessage", exception.getMessage()));
        }
}