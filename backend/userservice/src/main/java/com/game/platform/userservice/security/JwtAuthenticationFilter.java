package com.game.platform.userservice.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;

@Component
@Slf4j
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtTokenProvider jwtTokenProvider;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {
        
        try {
            String token = jwtTokenProvider.getTokenFromRequest(request);
            
            if (token == null) {
                log.debug("No token found in request");
                filterChain.doFilter(request, response);
                return;
            }
            
            if (!jwtTokenProvider.validateToken(token)) {
                log.warn("Invalid token");
                filterChain.doFilter(request, response);
                return;
            }
            
            String email = jwtTokenProvider.getEmailFromToken(token);
            log.info("Token valid for user: {}", email);
            
            String role = jwtTokenProvider.getRoleFromToken(token);
            
            var authorities = Arrays.asList(
                    new SimpleGrantedAuthority("ROLE_" + role)
            );
            
            UsernamePasswordAuthenticationToken auth =
                    new UsernamePasswordAuthenticationToken(
                            email,
                            null,
                            authorities
                    );
            
            SecurityContextHolder.getContext().setAuthentication(auth);
            
        } catch (Exception ex) {
            log.error("Authentication error: {}", ex.getMessage());
        }
        
        filterChain.doFilter(request, response);
    }
}
