package com.game.platform.gateway.security;

import lombok.extern.slf4j.Slf4j;

import com.game.platform.common.error.ApiError;
import com.game.platform.gateway.error.ReactiveErrorWriter;
import org.springframework.http.HttpStatus;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

@Component
@Slf4j
public class JwtAuthenticationFilter extends AbstractGatewayFilterFactory<Object> {

    private final JwtTokenProvider jwtTokenProvider;
    private final ReactiveErrorWriter errorWriter;

    public JwtAuthenticationFilter(JwtTokenProvider jwtTokenProvider, ReactiveErrorWriter errorWriter) {
        super(Object.class);
        this.jwtTokenProvider = jwtTokenProvider;
        this.errorWriter = errorWriter;
    }

    @Override
    public GatewayFilter apply(Object config) {
        return (exchange, chain) -> {
            String token = extractToken(exchange);

            if (token == null || !jwtTokenProvider.validateToken(token)) {
                return onError(exchange);
            }

            return chain.filter(exchange);
        };
    }

    private String extractToken(ServerWebExchange exchange) {
        String authHeader = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }

    private reactor.core.publisher.Mono<Void> onError(ServerWebExchange exchange) {
        ApiError error = ApiError.create(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
        log.warn("Rejecting request without a valid bearer token: errorId={}", error.errorId());
        return errorWriter.write(exchange, HttpStatus.UNAUTHORIZED, error);
    }
}