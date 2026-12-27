package com.game.platform.transactionservice.exception;

import com.game.platform.common.error.ApiError;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
@Order(0)
public class TransactionExceptionHandler {
        private static final Logger log = LoggerFactory.getLogger(TransactionExceptionHandler.class);

        @ExceptionHandler(IllegalArgumentException.class)
        public ResponseEntity<ApiError> handleIllegalArgumentException(
                        IllegalArgumentException exception) {
                String message = exception.getMessage() == null ? "Invalid request" : exception.getMessage();
                ApiError error = ApiError.create(HttpStatus.BAD_REQUEST, message);
                log.warn("Transaction request rejected: errorId={}", error.errorId());
                return ResponseEntity.badRequest().body(error);
        }
}