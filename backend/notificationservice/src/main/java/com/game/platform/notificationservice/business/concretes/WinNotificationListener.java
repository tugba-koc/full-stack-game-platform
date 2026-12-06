package com.game.platform.notificationservice.business.concretes;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Base64;
import java.util.Locale;
import java.util.UUID;
import java.util.stream.Collectors;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.extern.slf4j.Slf4j;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import com.game.platform.notificationservice.dataAccess.abstracts.SentNotificationRepository;
import com.game.platform.notificationservice.entities.concretes.SentNotification;

@Slf4j
@Service
public class WinNotificationListener {
        private static final Locale NAME_LOCALE = Locale.forLanguageTag("tr-TR");
        private final JavaMailSender mailSender;
        private final SentNotificationRepository repository;
        private final String sender;

        public WinNotificationListener(JavaMailSender mailSender, SentNotificationRepository repository,
                        @Value("${spring.mail.username}") String sender) {
                this.mailSender = mailSender;
                this.repository = repository;
                this.sender = sender;
        }

        @RabbitListener(queues = "game.notifications")
        public void notifyMembers(String event) throws MessagingException {
                log.info("Received notification event: " + event);
                String[] parts = event.split("\n", -1);
                if (parts[0].equals("v2")) {
                        if (parts.length != 6) {
                                throw new IllegalArgumentException("Invalid notification event");
                        }
                        String winnerName = decode(parts[2]);
                        String gameName = decode(parts[3]);
                        String communities = decode(parts[4]);
                        if (parts[1].isBlank() || winnerName.isBlank() || gameName.isBlank()
                                        || communities.isBlank() || parts[5].isBlank()) {
                                throw new IllegalArgumentException("Invalid notification event");
                        }
                        send(parts[1], parts[5], capitalizeWords(winnerName), gameName,
                                        capitalizeCommunities(communities));
                        return;
                }
                if (parts.length < 3 || parts[0].isBlank() || parts[1].isBlank()) {
                        throw new IllegalArgumentException("Invalid notification event");
                }
                log.warn("Processing legacy notification event {} without winner, game or community names", parts[0]);
                for (int i = 2; i < parts.length; i++) {
                        String recipient = parts[i];
                        if (recipient.isBlank()) {
                                throw new IllegalArgumentException("Invalid notification recipient");
                        }
                        send(parts[0], recipient, "A fellow community member", "a game", null);
                }
        }

        private void send(String eventId, String recipient, String winnerName, String gameName, String communities)
                        throws MessagingException {
                String id = UUID.nameUUIDFromBytes((eventId + "\n" + recipient)
                                .getBytes(StandardCharsets.UTF_8)).toString();
                if (repository.existsById(id)) {
                        return;
                }
                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, StandardCharsets.UTF_8.name());
                helper.setFrom(sender);
                helper.setTo(recipient);
                helper.setSubject("A community member just won!");
                String communityText = communities == null ? "" : " from your community " + communities;
                String plainText = "Hello!\n\n"
                                + winnerName + communityText + " just won in " + gameName + "!\n\n"
                                + "Celebrate their win and join the fun. Choose a game, give it a try, "
                                + "and you might have a win of your own to share with your community.\n\n"
                                + "Good luck, and enjoy playing!\n\n"
                                + "The Game Platform Team";
                String communityHtml = communities == null ? ""
                                : " from your community <strong style=\"color:#a855f7;\">"
                                                + escapeHtml(communities) + "</strong>";
                String html = """
                                <!DOCTYPE html>
                                <html lang="en">
                                <body style="margin:0;padding:24px 12px;background:#eef2ff;font-family:Arial,sans-serif;color:#1e293b;">
                                  <table role="presentation" style="width:100%%;max-width:560px;margin:0 auto;border-collapse:collapse;">
                                    <tr><td style="padding:32px;background:#312e81;border-radius:16px 16px 0 0;color:#ffffff;">
                                      <img src="cid:game-logo" alt="Game Platform logo" width="96" height="96"
                                        style="display:block;width:96px;height:96px;border-radius:16px;background:#ffffff;margin-bottom:20px;">
                                      <p style="margin:0 0 12px;color:#c4b5fd;font-size:13px;font-weight:bold;letter-spacing:1px;">GAME PLATFORM</p>
                                      <h1 style="margin:0;font-size:28px;line-height:1.2;">A win worth celebrating!</h1>
                                    </td></tr>
                                    <tr><td style="padding:32px;background:#ffffff;border-radius:0 0 16px 16px;font-size:16px;line-height:1.6;">
                                      <p style="margin-top:0;">Hello!</p>
                                      <p><strong style="color:#4f46e5;">%s</strong>%s just won in
                                      <strong style="color:#0f766e;">%s</strong>!</p>
                                      <p>Celebrate their win and join the fun. Choose a game, give it a try,
                                      and you might have a win of your own to share with your community.</p>
                                      <p style="margin-bottom:0;">Good luck, and enjoy playing!<br>
                                      <strong style="color:#000000;">The Game Platform Team</strong></p>
                                    </td></tr>
                                  </table>
                                </body>
                                </html>
                                """.formatted(escapeHtml(winnerName), communityHtml, escapeHtml(gameName));
                helper.setText(plainText, html);
                helper.addInline("game-logo", new ClassPathResource("email/splash-image.jpg"), "image/jpeg");
                mailSender.send(message);
                log.info("Notification sent to " + recipient);
                repository.saveAndFlush(new SentNotification(id, recipient));
        }

        private String decode(String value) {
                return new String(Base64.getDecoder().decode(value), StandardCharsets.UTF_8);
        }

        private String capitalizeWords(String value) {
                StringBuilder result = new StringBuilder();
                boolean atWordStart = true;
                for (int i = 0; i < value.length();) {
                        int codePoint = value.codePointAt(i);
                        int next = i + Character.charCount(codePoint);
                        String character = value.substring(i, next);
                        result.append(atWordStart && Character.isLetter(codePoint)
                                        ? character.toUpperCase(NAME_LOCALE) : character);
                        if (Character.isLetter(codePoint) || Character.isDigit(codePoint)) {
                                atWordStart = false;
                        } else if (Character.isWhitespace(codePoint) || codePoint == '-') {
                                atWordStart = true;
                        }
                        i = next;
                }
                return result.toString();
        }

        private String capitalizeCommunities(String communities) {
                return Arrays.stream(communities.split(", ", -1))
                                .map(String::strip)
                                .map(name -> {
                                        if (name.isEmpty()) {
                                                return name;
                                        }
                                        int end = Character.charCount(name.codePointAt(0));
                                        return name.substring(0, end).toUpperCase(NAME_LOCALE) + name.substring(end);
                                })
                                .collect(Collectors.joining(", "));
        }

        private String escapeHtml(String value) {
                return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                                .replace("\"", "&quot;").replace("'", "&#39;");
        }
}
