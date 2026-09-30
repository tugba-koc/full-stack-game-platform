package com.game.platform.communityservice.business.concretes;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.http.HttpHeaders;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.HtmlUtils;

import com.game.platform.communityservice.business.abstracts.CommunityService;
import com.game.platform.communityservice.dataAccess.abstracts.CommunityRepository;
import com.game.platform.communityservice.dto.responses.CommunityResponse;
import com.game.platform.communityservice.dto.responses.CommunityMemberResponse;
import com.game.platform.communityservice.entities.concretes.Community;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommunityManager implements CommunityService {
        private final JavaMailSender mailSender;
        private final CommunityRepository communityRepository;
        private final WebClient userServiceWebClient;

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
        public void sendFriendInvitation(String inviterEmail, String recipientEmail) {
                sendInvitationEmail(inviterEmail, recipientEmail, null);
        }

        @Override
        @Transactional
        public void sendFriendInvitation(String communityId, String inviterEmail, String recipientEmail) {
                Community community = communityRepository.findById(communityId)
                                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                                                "Community not found"));
                if (!community.getUserId().equalsIgnoreCase(inviterEmail)) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "Only the community owner can invite members");
                }
                if (inviterEmail.equalsIgnoreCase(recipientEmail)
                                || community.getAcceptedMembers().stream()
                                                .anyMatch(email -> email.equalsIgnoreCase(recipientEmail))) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "The user is already a community member");
                }
                if (community.getInvitedMembers().stream()
                                .anyMatch(email -> email.equalsIgnoreCase(recipientEmail))) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "A pending invitation already exists");
                }

                community.getInvitedMembers().add(recipientEmail.trim());
                communityRepository.save(community);
                sendInvitationEmail(inviterEmail, recipientEmail, community);
        }

        private void sendInvitationEmail(String inviterEmail, String recipientEmail, Community community) {
                try {
                        MimeMessage message = mailSender.createMimeMessage();
                        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
                        String inviter = HtmlUtils.htmlEscape(inviterEmail);
                        helper.setTo(recipientEmail);
                        if (community == null) {
                                helper.setSubject("Game Platform'a Davetlisin!");
                                helper.setText("<p><strong>%s</strong> seni Game Platform'a davet etti.</p>"
                                                .formatted(inviter), true);
                        } else {
                                helper.setSubject("Bir topluluğa davet edildin");
                                helper.setText("""
                                                <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; color: #1f2937; text-align: center;">
                                                    <div style="font-size: 24px; font-weight: bold; color: #d7263d; margin: 12px 0 20px;">Game Platform</div>
                                                    <h1 style="color: #2563eb; margin-bottom: 12px;">Topluluğa katıl</h1>
                                                    <p style="font-size: 16px; line-height: 1.6;"><strong>%s</strong> seni <strong>%s</strong> topluluğuna davet etti.</p>
                                                    <p style="font-size: 15px; line-height: 1.6;">Uygulamadaki katılım isteğinde şu topluluk kodunu kullan: <strong>%s</strong></p>
                                                </div>
                                                """
                                                .formatted(inviter, HtmlUtils.htmlEscape(community.getCommunityName()),
                                                                HtmlUtils.htmlEscape(community.getId())),
                                                true);
                        }
                        mailSender.send(message);
                } catch (Exception exception) {
                        throw new IllegalStateException("Invitation email could not be sent", exception);
                }
        }

        @Override
        public List<CommunityMemberResponse> getMembers(String email, String authorizationHeader) {
                List<String> acceptedEmails = communityRepository.findAllByUserId(email)
                                .stream()
                                .filter(community -> community.getAcceptedMembers() != null)
                                .flatMap(community -> community.getAcceptedMembers().stream())
                                .distinct()
                                .toList();
                return getProfiles(acceptedEmails, authorizationHeader);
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

        private List<CommunityMemberResponse> getProfiles(List<String> emails, String authorizationHeader) {
                if (emails.isEmpty()) {
                        return List.of();
                }

                List<CommunityMemberResponse> profiles = userServiceWebClient.post()
                                .uri("/api/auth/user/profiles")
                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                .bodyValue(emails)
                                .retrieve()
                                .bodyToFlux(CommunityMemberResponse.class)
                                .collectList()
                                .block();

                if (profiles == null || profiles.isEmpty()) {
                        return List.of();
                }

                Map<String, CommunityMemberResponse> profilesByEmail = profiles.stream()
                                .collect(Collectors.toMap(
                                                profile -> profile.email().toLowerCase(Locale.ROOT),
                                                Function.identity(),
                                                (first, ignored) -> first));
                return emails.stream()
                                .map(email -> profilesByEmail.get(email.toLowerCase(Locale.ROOT)))
                                .filter(profile -> profile != null)
                                .toList();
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

                invitedMembers.removeIf(email -> email.equalsIgnoreCase(memberEmail));
                acceptedMembers.add(memberEmail);
                communityRepository.save(community);
        }
}