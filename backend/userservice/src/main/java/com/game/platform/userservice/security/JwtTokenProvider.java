package com.game.platform.userservice.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import com.game.platform.userservice.entities.enums.UserRole;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.List;

@Component
@Slf4j
public class JwtTokenProvider {

        @Value("${app.jwtSecret}")
        private String jwtSecret;

        @Value("${app.jwtExpirationInMs}")
        private int jwtExpirationInMs;

        private SecretKey getSigningKey() {
                return Keys.hmacShaKeyFor(jwtSecret.getBytes());
        }

        public String generateToken(Authentication authentication, String userId) {
                String email = authentication.getName();

                List<String> authorities = authentication.getAuthorities().stream()
                                .map(GrantedAuthority::getAuthority)
                                .toList();

                String role = authorities.stream()
                                .findFirst()
                                .orElse("ROLE_USER");

                return Jwts.builder()
                                .subject(email)
                                .claim("userId", userId)
                                .claim("authorities", authorities)
                                .claim("role", role)
                                .issuedAt(new Date())
                                .expiration(new Date(System.currentTimeMillis() + jwtExpirationInMs))
                                .signWith(getSigningKey())
                                .compact();
        }

        public String generateTokenFromEmail(String email) {
                return Jwts.builder()
                                .subject(email)
                                .issuedAt(new Date())
                                .expiration(new Date(System.currentTimeMillis() + jwtExpirationInMs))
                                .signWith(getSigningKey())
                                .compact();
        }

        public String getEmailFromToken(String token) {
                Claims claims = Jwts.parser()
                                .verifyWith(getSigningKey())
                                .build()
                                .parseSignedClaims(token)
                                .getPayload();

                return claims.getSubject();
        }

        public String getUserIdFromToken(String token) {
                Claims claims = Jwts.parser()
                                .verifyWith(getSigningKey())
                                .build()
                                .parseSignedClaims(token)
                                .getPayload();

                return claims.get("userId", String.class);
        }

        public boolean validateToken(String token) {
                try {
                        Jwts.parser()
                                        .verifyWith(getSigningKey())
                                        .build()
                                        .parseSignedClaims(token);
                        return true;
                } catch (ExpiredJwtException e) {
                        log.warn("JWT expired");
                } catch (SecurityException e) {
                        log.warn("JWT signature invalid");
                } catch (MalformedJwtException e) {
                        log.warn("JWT malformed");
                } catch (Exception e) {
                        log.warn("JWT validation failed: {}", e.getMessage());
                }

                return false;
        }

        public long getExpirationTime() {
                return jwtExpirationInMs;
        }

        public String getRoleFromToken(String token) {
                Claims claims = Jwts.parser()
                                .verifyWith(getSigningKey())
                                .build()
                                .parseSignedClaims(token)
                                .getPayload();

                String role = claims.get("role", String.class);
                String enumRole = role.startsWith("ROLE_") ? role.substring(5) : role;
                return UserRole.valueOf(enumRole).toString();
        }

        public String getTokenFromRequest(HttpServletRequest request) {
                return getTokenFromAuthorizationHeader(request.getHeader("Authorization"));
        }

        public String getTokenFromAuthorizationHeader(String authHeader) {
                if (authHeader != null && authHeader.regionMatches(true, 0, "Bearer ", 0, 7)) {
                        String token = authHeader.substring(7).trim();
                        return token.isEmpty() ? null : token;
                }
                return null;
        }
}