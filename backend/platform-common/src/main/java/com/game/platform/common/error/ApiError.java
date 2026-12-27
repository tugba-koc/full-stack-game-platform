package com.game.platform.common.error;

import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;

public record ApiError(String code, String errorMessage, String errorId) {
    public static ApiError create(HttpStatusCode status, String errorMessage) {
        HttpStatus knownStatus = HttpStatus.resolve(status.value());
        String code = knownStatus == null ? "HTTP_" + status.value() : knownStatus.name();
        return new ApiError(code, errorMessage, UUID.randomUUID().toString());
    }
}
