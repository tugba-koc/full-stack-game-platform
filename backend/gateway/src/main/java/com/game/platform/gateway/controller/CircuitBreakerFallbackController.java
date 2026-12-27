package com.game.platform.gateway.controller;

import com.game.platform.common.error.ApiError;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
public class CircuitBreakerFallbackController {
    private static final Logger log = LoggerFactory.getLogger(CircuitBreakerFallbackController.class);

    @RequestMapping(
            value = "/fallback/{service}",
            method = {
                    RequestMethod.GET,
                    RequestMethod.POST,
                    RequestMethod.PUT,
                    RequestMethod.DELETE,
                    RequestMethod.PATCH
            })
    public Mono<ResponseEntity<Map<String, String>>> fallback(@PathVariable String service) {
        String message = service + " is temporarily unavailable";
        ApiError error = ApiError.create(HttpStatus.SERVICE_UNAVAILABLE, message);
        log.warn("Gateway fallback: service={}, errorId={}", service, error.errorId());
        return Mono.just(ResponseEntity
                .status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                        "error", error.code(),
                        "message", message,
                        "code", error.code(),
                        "errorMessage", error.errorMessage(),
                        "errorId", error.errorId())));
    }
}
