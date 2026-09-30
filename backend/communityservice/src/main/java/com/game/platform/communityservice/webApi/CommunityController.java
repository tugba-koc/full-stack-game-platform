package com.game.platform.communityservice.webApi;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.game.platform.communityservice.business.abstracts.CommunityService;
import com.game.platform.communityservice.dto.requests.FriendInvitationRequest;
import com.game.platform.communityservice.security.JwtTokenProvider;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/community")
@RequiredArgsConstructor
public class CommunityController {
        private final CommunityService communityService;
        private final JwtTokenProvider jwtTokenProvider;

        @PostMapping("/invitations")
        public ResponseEntity<Void> sendFriendInvitation(
                        @Valid @RequestBody FriendInvitationRequest request,
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                communityService.sendFriendInvitation(jwtTokenProvider.getEmailFromToken(token), request.email());
                return ResponseEntity.noContent().build();
        }
}