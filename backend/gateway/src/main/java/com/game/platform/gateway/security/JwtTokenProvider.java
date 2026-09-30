package com.game.platform.gateway.security;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtTokenProvider {
        @Value("${app.jwtSecret}")
        private String jwtSecret;

        public boolean validateToken(String token) {
                try {
                        Jwts.parser().verifyWith(getSigningKey()).build().parseSignedClaims(token);
                        return true;
                } catch (Exception exception) {
                        return false;
                }
        }

        private SecretKey getSigningKey() {
                return Keys.hmacShaKeyFor(jwtSecret.getBytes());
        }
}