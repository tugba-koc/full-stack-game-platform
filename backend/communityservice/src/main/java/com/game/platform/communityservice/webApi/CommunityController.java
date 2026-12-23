package com.game.platform.communityservice.webApi;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

import com.game.platform.communityservice.business.abstracts.CommunityService;
import com.game.platform.communityservice.dto.requests.CreateCommunityRequest;
import com.game.platform.communityservice.dto.requests.FriendInvitationRequest;
import com.game.platform.communityservice.dto.responses.CommunityResponse;
import com.game.platform.communityservice.dto.responses.CommunityMemberResponse;
import com.game.platform.communityservice.dto.responses.ReceivedCommunityInvitationResponse;
import com.game.platform.communityservice.security.JwtTokenProvider;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
@RequestMapping("/api/community")
@RequiredArgsConstructor
public class CommunityController {
        private final CommunityService communityService;
        private final JwtTokenProvider jwtTokenProvider;

        @PostMapping
        public ResponseEntity<CommunityResponse> createCommunity(
                        @Valid @RequestBody CreateCommunityRequest request,
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                CommunityResponse community = communityService.createCommunity(
                                jwtTokenProvider.getEmailFromToken(token), request.communityName());
                return ResponseEntity.status(HttpStatus.CREATED).body(community);
        }

        @GetMapping("/mine")
        public List<CommunityResponse> getMyCommunities(
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }
                return communityService.getMyCommunities(jwtTokenProvider.getEmailFromToken(token));
        }

        @PostMapping("/{communityId}/invite")
        public ResponseEntity<Void> inviteMember(
                        @PathVariable String communityId,
                        @Valid @RequestBody FriendInvitationRequest request,
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                communityService.inviteMember(
                                communityId,
                                jwtTokenProvider.getEmailFromToken(token),
                                request.email(),
                                authorizationHeader);
                return ResponseEntity.noContent().build();
        }

        @PostMapping("/{communityId}/join")
        public ResponseEntity<Void> joinCommunity(
                        @PathVariable String communityId,
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                communityService.joinCommunity(communityId, jwtTokenProvider.getEmailFromToken(token));
                return ResponseEntity.noContent().build();
        }

        @GetMapping("/members")
        public List<CommunityMemberResponse> getMembers(
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                return communityService.getMembers(jwtTokenProvider.getEmailFromToken(token), authorizationHeader);
        }

        @GetMapping("/invited-members")
        public List<String> getInvitedMembers(
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                return communityService.getInvitedMembers(jwtTokenProvider.getEmailFromToken(token));
        }

        @GetMapping("/received-invitations")
        public List<ReceivedCommunityInvitationResponse> getReceivedInvitations(
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }

                return communityService.getReceivedInvitations(jwtTokenProvider.getEmailFromToken(token));
        }

        @DeleteMapping("/account")
        public ResponseEntity<Void> removeAccountFromCommunities(
                        @RequestHeader("Authorization") String authorizationHeader) {
                String token = jwtTokenProvider.getTokenFromAuthorizationHeader(authorizationHeader);
                if (token == null || !jwtTokenProvider.validateToken(token)) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }
                communityService.removeAccountFromCommunities(jwtTokenProvider.getEmailFromToken(token));
                return ResponseEntity.noContent().build();
        }

}