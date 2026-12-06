package com.game.platform.transactionservice.security;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtTokenProvider {
        @Value("${app.jwtSecret}")
        private String jwtSecret;

        public String getUserIdFromAuthorizationHeader(String authorizationHeader) {
                if (authorizationHeader == null || !authorizationHeader.regionMatches(true, 0, "Bearer ", 0, 7)) {
                        return null;
                }

                String token = authorizationHeader.substring(7).trim();
                if (token.isEmpty()) {
                        return null;
                }

                try {
                        Claims claims = Jwts.parser()
                                        .verifyWith(getSigningKey())
                                        .build()
                                        .parseSignedClaims(token)
                                        .getPayload();
                        return claims.get("userId", String.class);
                } catch (Exception exception) {
                        return null;
                }
        }

        public String getEmailFromAuthorizationHeader(String authorizationHeader) {
                String token = authorizationHeader.substring(7).trim();
                return Jwts.parser()
                                .verifyWith(getSigningKey())
                                .build()
                                .parseSignedClaims(token)
                                .getPayload()
                                .getSubject();
        }

        private SecretKey getSigningKey() {
                return Keys.hmacShaKeyFor(jwtSecret.getBytes());
        }
}