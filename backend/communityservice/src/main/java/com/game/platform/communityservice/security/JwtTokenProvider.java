package com.game.platform.communityservice.security;

import java.util.Date;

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

        public boolean validateToken(String token) {
                try {
                        Jwts.parser().verifyWith(getSigningKey()).build().parseSignedClaims(token);
                        return true;
                } catch (Exception exception) {
                        return false;
                }
        }

        public String getEmailFromToken(String token) {
                Claims claims = Jwts.parser()
                                .verifyWith(getSigningKey())
                                .build()
                                .parseSignedClaims(token)
                                .getPayload();
                return claims.getSubject();
        }

        public String getTokenFromAuthorizationHeader(String authHeader) {
                if (authHeader != null && authHeader.regionMatches(true, 0, "Bearer ", 0, 7)) {
                        String token = authHeader.substring(7).trim();
                        return token.isEmpty() ? null : token;
                }
                return null;
        }

        private SecretKey getSigningKey() {
                return Keys.hmacShaKeyFor(jwtSecret.getBytes());
        }
}