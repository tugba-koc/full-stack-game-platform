package com.game.platform.gateway.security;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
@Slf4j
public class JwtAuthenticationFilter extends AbstractGatewayFilterFactory<Object> {

    private final WebClient webClient;

    public JwtAuthenticationFilter(WebClient.Builder webClientBuilder) {
        super(Object.class);
        this.webClient = webClientBuilder.build();
    }

    @Override
    public GatewayFilter apply(Object config) {
        return (exchange, chain) -> {
            String token = extractToken(exchange);

            if (token == null) {
                log.warn("Rejecting request without a bearer token");
                return onError(exchange);
            }

            return validateToken(token)
                    .flatMap(isValid -> {
                        if (isValid) {
                            return chain.filter(exchange);
                        } else {
                            log.warn("User service returned valid=false for bearer token");
                            return onError(exchange);
                        }
                    })
                    .onErrorResume(e -> {
                        log.error("Token validation failed", e);
                        return onError(exchange);
                    });
        };
    }

    private String extractToken(ServerWebExchange exchange) {
        String authHeader = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }

    private Mono<Boolean> validateToken(String token) {
        return webClient.post()
                .uri("http://user-service/api/auth/user/validate?token={token}", token)
                .header("Authorization", "Bearer " + token)
                .retrieve()
                .bodyToMono(TokenValidationResponse.class)
                .map(response -> {
                    boolean valid = Boolean.TRUE.equals(response.valid());
                    log.info("User service token validation response: valid={}", valid);
                    return valid;
                });
    }

    private Mono<Void> onError(ServerWebExchange exchange) {
        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
        return exchange.getResponse().setComplete();
    }

    private record TokenValidationResponse(Boolean valid) {
    }
}