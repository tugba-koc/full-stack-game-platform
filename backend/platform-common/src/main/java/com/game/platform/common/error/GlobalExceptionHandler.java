package com.game.platform.common.error;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.ErrorResponse;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingRequestHeaderException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
@Order(Ordered.LOWEST_PRECEDENCE)
public class GlobalExceptionHandler {
    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);
    private static final String UNEXPECTED_MESSAGE = "Something went wrong. Please try again.";

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ApiError> handleStatus(ResponseStatusException exception) {
        HttpStatusCode status = exception.getStatusCode();
        String message = exception.getReason() == null
                ? (status.is5xxServerError() ? UNEXPECTED_MESSAGE : "Request failed")
                : exception.getReason();
        return response(status, exception.getHeaders(), message, exception);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleValidation(MethodArgumentNotValidException exception) {
        String message = exception.getBindingResult().getAllErrors().stream()
                .map(error -> error.getDefaultMessage())
                .filter(value -> value != null && !value.isBlank())
                .findFirst()
                .orElse("Invalid request");
        return response(HttpStatus.BAD_REQUEST, exception.getHeaders(), message, exception);
    }

    @ExceptionHandler(MissingRequestHeaderException.class)
    public ResponseEntity<ApiError> handleMissingHeader(MissingRequestHeaderException exception) {
        return response(HttpStatus.BAD_REQUEST, exception.getHeaders(), "Required request header is missing", exception);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiError> handleUnreadable(HttpMessageNotReadableException exception) {
        return response(HttpStatus.BAD_REQUEST, HttpHeaders.EMPTY, "Request body is invalid", exception);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleUnexpected(Exception exception) {
        if (exception instanceof ErrorResponse errorResponse) {
            HttpStatusCode status = errorResponse.getStatusCode();
            return response(status, errorResponse.getHeaders(),
                    status.is5xxServerError() ? UNEXPECTED_MESSAGE : "Request failed", exception);
        }
        return response(HttpStatus.INTERNAL_SERVER_ERROR, HttpHeaders.EMPTY, UNEXPECTED_MESSAGE, exception);
    }

    private ResponseEntity<ApiError> response(
            HttpStatusCode status, HttpHeaders headers, String message, Exception exception) {
        ApiError error = ApiError.create(status, message);
        if (status.is5xxServerError()) {
            log.error("Request failed: code={}, errorId={}", error.code(), error.errorId(), exception);
        } else {
            log.warn("Request rejected: code={}, errorId={}", error.code(), error.errorId());
        }
        return ResponseEntity.status(status).headers(headers).body(error);
    }
}
