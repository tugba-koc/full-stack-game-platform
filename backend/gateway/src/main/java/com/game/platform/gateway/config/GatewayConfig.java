package com.game.platform.gateway.config;

import com.game.platform.gateway.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.cloud.gateway.filter.ratelimit.KeyResolver;
import reactor.core.publisher.Mono;

@Configuration
@RequiredArgsConstructor
public class GatewayConfig {

        private final JwtAuthenticationFilter jwtAuthenticationFilter;

        @Bean
        public KeyResolver clientIpKeyResolver() {
                return exchange -> Mono.justOrEmpty(exchange.getRequest().getRemoteAddress())
                                .map(address -> address.getAddress().getHostAddress())
                                .defaultIfEmpty("unknown");
        }

        @Bean
        public RouteLocator routeLocator(RouteLocatorBuilder builder) {
                return builder.routes()
                                .route("user-service-openapi", r -> r
                                                .path("/user-service/v3/api-docs")
                                                .filters(f -> f.stripPrefix(1))
                                                .uri("lb://user-service"))
                                .route("transaction-service-openapi", r -> r
                                                .path("/transaction-service/v3/api-docs")
                                                .filters(f -> f.stripPrefix(1))
                                                .uri("lb://transaction-service"))
                                .route("community-service-openapi", r -> r
                                                .path("/community-service/v3/api-docs")
                                                .filters(f -> f.stripPrefix(1))
                                                .uri("lb://community-service"))
                                .route("balance-service-openapi", r -> r
                                                .path("/balance-service/v3/api-docs")
                                                .filters(f -> f.stripPrefix(1))
                                                .uri("lb://balance-service"))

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
                                .route("auth-user-account", r -> r
                                                .path("/api/auth/user/account")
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