package com.game.platform.gateway.config;

import com.game.platform.gateway.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class GatewayConfig {

        private final JwtAuthenticationFilter jwtAuthenticationFilter;

        @Bean
        public RouteLocator routeLocator(RouteLocatorBuilder builder) {
                return builder.routes()
                                .route("auth-user-login", r -> r
                                                .path("/api/auth/user/login")
                                                .uri("lb://user-service"))

                                .route("auth-user-register", r -> r
                                                .path("/api/auth/user/register")
                                                .uri("lb://user-service"))

                                .route("auth-user-forgot-password", r -> r
                                                .path("/api/auth/user/forgot-password")
                                                .uri("lb://user-service"))

                                .route("auth-user-validate", r -> r
                                                .path("/api/auth/user/validate")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://user-service"))

                                .route("auth-user-logout", r -> r
                                                .path("/api/auth/user/logout")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://user-service"))
                                .route("auth-user-user-info", r -> r
                                                .path("/api/auth/user/user-info")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://user-service"))
                                .route("auth-user-profiles", r -> r
                                                .path("/api/auth/user/profiles")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://user-service"))
                                .route("auth-user-invitations", r -> r
                                                .path("/api/auth/user/invitations")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://user-service"))

                                .route("community-service", r -> r
                                                .path("/api/community/**")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://community-service"))

                                .route("transaction-service", r -> r
                                                .path("/api/v1/transaction/**")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://transaction-service"))
                                .route("balance-service", r -> r
                                                .path("/api/v1/balance/**")
                                                .filters(f -> f.filter(jwtAuthenticationFilter.apply(new Object())))
                                                .uri("lb://balance-service"))

                                .build();
        }
}