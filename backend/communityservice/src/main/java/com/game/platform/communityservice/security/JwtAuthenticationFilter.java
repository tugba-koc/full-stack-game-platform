package com.game.platform.communityservice.security;

import java.io.IOException;
import java.util.List;

import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
        private final JwtTokenProvider jwtTokenProvider;

        @Override
        protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                        FilterChain filterChain) throws ServletException, IOException {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(
                                request.getHeader(HttpHeaders.AUTHORIZATION));
                if (token != null && jwtTokenProvider.validateToken(token)) {
                        String email = jwtTokenProvider.getEmailFromToken(token);
                        if (email != null && !email.isBlank()) {
                                SecurityContextHolder.getContext().setAuthentication(
                                                new UsernamePasswordAuthenticationToken(email, null, List.of()));
                        }
                }

                filterChain.doFilter(request, response);
        }
}
