package com.game.platform.communityservice.business.concretes;

import java.util.List;

import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.util.HtmlUtils;

import com.game.platform.communityservice.business.abstracts.CommunityService;
import com.game.platform.communityservice.dataAccess.abstracts.CommunityRepository;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommunityManager implements CommunityService {
        private final JavaMailSender mailSender;
        private final CommunityRepository communityRepository;

        public void sendFriendInvitation(String inviterEmail, String recipientEmail) {
                try {
                        MimeMessage message = mailSender.createMimeMessage();
                        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
                        String inviter = HtmlUtils.htmlEscape(inviterEmail);

                        helper.setTo(recipientEmail);
                        helper.setSubject("Game Platform'a Davetlisin!");
                        helper.setText("""
                                        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; color: #1f2937; text-align: center;">
                                            <div style="font-size: 24px; font-weight: bold; color: #d7263d; margin: 12px 0 20px;">Game Platform</div>
                                            <h1 style="color: #2563eb; margin-bottom: 12px;">Oyuna Katıl!</h1>
                                            <p style="font-size: 16px; line-height: 1.6;"><strong>%s</strong> seni Game Platform'a davet etti.</p>
                                            <p style="font-size: 15px; line-height: 1.6;">Arkadaşlarınla bağlantı kurabilir, birlikte oynayabilir ve yeni oyunlar keşfedebilirsin.</p>
                                            <p style="font-size: 12px; color: #6b7280;">Game Platform - Birlikte oyna, birlikte kazan.</p>
                                        </div>
                                        """
                                        .formatted(inviter), true);

                        mailSender.send(message);
                } catch (Exception exception) {
                        throw new IllegalStateException("Friend invitation email could not be sent", exception);
                }
        }

        @Override
        public List<String> getMembers(String email) {
                return communityRepository.findAllByUserId(email)
                        .stream()
                        .filter(community -> community.getMembers() != null)
                        .flatMap(community -> community.getMembers().stream())
                        .distinct()
                        .toList();
        }
}