package com.game.platform.communityservice.business.concretes;

import lombok.extern.slf4j.Slf4j;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;
import java.util.function.Supplier;
import java.util.stream.Collectors;

import io.github.resilience4j.circuitbreaker.CallNotPermittedException;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.server.ResponseStatusException;

import com.game.platform.communityservice.business.abstracts.CommunityService;
import com.game.platform.communityservice.dataAccess.abstracts.CommunityRepository;
import com.game.platform.communityservice.dto.responses.CommunityResponse;
import com.game.platform.communityservice.dto.responses.CommunityMemberResponse;
import com.game.platform.communityservice.dto.responses.ReceivedCommunityInvitationResponse;
import com.game.platform.communityservice.dto.responses.UserProfileLookupResponse;
import com.game.platform.communityservice.entities.concretes.Community;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommunityManager implements CommunityService {
        private final CommunityRepository communityRepository;
        private final WebClient userServiceWebClient;
        private final CircuitBreakerRegistry circuitBreakerRegistry;

        @Override
        @Transactional
        public CommunityResponse createCommunity(String ownerEmail, String communityName) {
                Community community = Community.builder()
                                .userId(ownerEmail)
                                .communityName(communityName.trim())
                                .build();
                community.getAcceptedMembers().add(ownerEmail);
                communityRepository.save(community);
                return new CommunityResponse(community.getId(), community.getCommunityName(), ownerEmail);
        }

        @Override
        public List<CommunityResponse> getMyCommunities(String ownerEmail) {
                return communityRepository.findAllByOwnerOrAcceptedMember(ownerEmail)
                                .stream()
                                .map(community -> new CommunityResponse(
                                                community.getId(), community.getCommunityName(), community.getUserId()))
                                .toList();
        }

        @Override
        @Transactional
        public void inviteMember(String communityId, String inviterEmail, String recipientEmail,
                        String authorizationHeader) {
                Community community = communityRepository.findById(communityId)
                                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                                                "Community not found"));
                if (!community.getUserId().equalsIgnoreCase(inviterEmail)) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "Only the community owner can invite members");
                }
                List<UserProfileLookupResponse> existingProfiles = getProfiles(
                                List.of(recipientEmail.trim()), authorizationHeader);
                if (existingProfiles.isEmpty()) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "No registered user was found for this email");
                }
                String invitedEmail = existingProfiles.get(0).email();

                if (inviterEmail.equalsIgnoreCase(invitedEmail)
                                || community.getAcceptedMembers().stream()
                                                .anyMatch(email -> email.equalsIgnoreCase(invitedEmail))) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "The user is already a community member");
                }
                if (community.getInvitedMembers().stream()
                                .anyMatch(email -> email.equalsIgnoreCase(invitedEmail))) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "A pending invitation already exists");
                }
                rejectSharedCommunity(inviterEmail, invitedEmail);

                community.getInvitedMembers().add(invitedEmail);
                communityRepository.save(community);
        }

        @Override
        public List<CommunityMemberResponse> getMembers(String email, String authorizationHeader) {
                List<Community> communities = communityRepository.findAllByOwnerOrAcceptedMember(email);
                List<String> acceptedEmails = communities
                                .stream()
                                .filter(community -> community.getAcceptedMembers() != null)
                                .flatMap(community -> community.getAcceptedMembers().stream())
                                .distinct()
                                .toList();
                Map<String, UserProfileLookupResponse> profilesByEmail = getProfiles(acceptedEmails,
                                authorizationHeader)
                                .stream()
                                .collect(Collectors.toMap(
                                                profile -> profile.email().toLowerCase(Locale.ROOT),
                                                Function.identity(),
                                                (first, ignored) -> first));

                return communities.stream()
                                .flatMap(community -> community.getAcceptedMembers().stream()
                                                .map(memberEmail -> profilesByEmail.get(
                                                                memberEmail.toLowerCase(Locale.ROOT)))
                                                .filter(profile -> profile != null)
                                                .map(profile -> new CommunityMemberResponse(
                                                                community.getId(),
                                                                community.getCommunityName(),
                                                                profile.userId(),
                                                                profile.email(),
                                                                profile.firstName(),
                                                                profile.lastName(),
                                                                profile.email().equalsIgnoreCase(community.getUserId()),
                                                                profile.email().equalsIgnoreCase(email))))
                                .toList();
        }

        @Override
        public List<String> getInvitedMembers(String email) {
                return communityRepository.findAllByUserId(email)
                                .stream()
                                .filter(community -> community.getInvitedMembers() != null)
                                .flatMap(community -> community.getInvitedMembers().stream())
                                .distinct()
                                .toList();
        }

        @Override
        public List<ReceivedCommunityInvitationResponse> getReceivedInvitations(String email) {
                return communityRepository.findAllInvitationsForEmail(email)
                                .stream()
                                .map(community -> new ReceivedCommunityInvitationResponse(
                                                community.getId(),
                                                community.getCommunityName(),
                                                community.getUserId()))
                                .toList();
        }

        private List<UserProfileLookupResponse> getProfiles(List<String> emails, String authorizationHeader) {
                if (emails.isEmpty()) {
                        return List.of();
                }

                log.info("Fetching profiles for emails: {}", emails);

                final String userProfileServiceUrl = "/api/auth/user/profiles";

                List<UserProfileLookupResponse> profiles = executeRemoteCall(
                                "userServiceCircuitBreaker",
                                () -> userServiceWebClient.post()
                                                .uri(userProfileServiceUrl)
                                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                                .bodyValue(emails)
                                                .retrieve()
                                                .bodyToFlux(UserProfileLookupResponse.class)
                                                .collectList()
                                                .block());
                                
                log.info("Profiles fetched: {}", profiles);

                if (profiles == null || profiles.isEmpty()) {
                        return List.of();
                }

                Map<String, UserProfileLookupResponse> profilesByEmail = profiles.stream()
                                .collect(Collectors.toMap(
                                                profile -> profile.email().toLowerCase(Locale.ROOT),
                                                Function.identity(),
                                                (first, ignored) -> first));
                return emails.stream()
                                .map(email -> profilesByEmail.get(email.toLowerCase(Locale.ROOT)))
                                .filter(profile -> profile != null)
                                .toList();
        }

        private <T> T executeRemoteCall(String circuitBreakerName, Supplier<T> remoteCall) {
                try {
                        return circuitBreakerRegistry.circuitBreaker(circuitBreakerName).executeSupplier(remoteCall);
                } catch (CallNotPermittedException exception) {
                        throw new ResponseStatusException(
                                        HttpStatus.SERVICE_UNAVAILABLE,
                                        "User service is temporarily unavailable",
                                        exception);
                }
        }

        @Override
        @Transactional
        public void joinCommunity(String communityId, String memberEmail) {
                var community = communityRepository.findById(communityId)
                                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                                                "Community not found"));

                List<String> acceptedMembers = community.getAcceptedMembers();
                if (acceptedMembers.stream().anyMatch(email -> email.equalsIgnoreCase(memberEmail))) {
                        return;
                }

                List<String> invitedMembers = community.getInvitedMembers();
                boolean isInvited = invitedMembers.stream()
                                .anyMatch(email -> email.equalsIgnoreCase(memberEmail));
                if (!isInvited) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "This user does not have an invitation to the community");
                }

                rejectSharedCommunity(community.getUserId(), memberEmail);
                invitedMembers.removeIf(email -> email.equalsIgnoreCase(memberEmail));
                acceptedMembers.add(memberEmail);
                communityRepository.save(community);
        }

        @Override
        @Transactional
        public void removeAccountFromCommunities(String email) {
                communityRepository.findAllByOwnerOrAcceptedMember(email)
                                .forEach(community -> {
                                        if (community.getUserId().equalsIgnoreCase(email)) {
                                                communityRepository.delete(community);
                                                return;
                                        }
                                        community.getAcceptedMembers()
                                                        .removeIf(member -> member.equalsIgnoreCase(email));
                                        community.getInvitedMembers()
                                                        .removeIf(member -> member.equalsIgnoreCase(email));
                                        communityRepository.save(community);
                                });
        }

        private void rejectSharedCommunity(String firstEmail, String secondEmail) {
                if (communityRepository.existsSharedCommunity(firstEmail, secondEmail)) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "You already share a community with this user");
                }
        }
}