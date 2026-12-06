package com.game.platform.notificationservice.business.concretes;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertArrayEquals;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Properties;

import jakarta.mail.Multipart;
import jakarta.mail.Part;
import jakarta.mail.Session;
import jakarta.mail.internet.MimeMessage;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;

import com.game.platform.notificationservice.dataAccess.abstracts.SentNotificationRepository;
import com.game.platform.notificationservice.entities.concretes.SentNotification;

class WinNotificationListenerTest {
        @Test
        void skipsAlreadySentRecipientOnRedelivery() throws Exception {
                JavaMailSender mail = mockMailSender();
                SentNotificationRepository repository = mock(SentNotificationRepository.class);
                when(repository.existsById(any())).thenReturn(true, false);
                WinNotificationListener listener = new WinNotificationListener(mail, repository, "sender@example.com");

                listener.notifyMembers("event-id\nwinner@example.com\nfirst@example.com\nsecond@example.com");

                verify(mail, times(1)).send(any(MimeMessage.class));
                verify(repository, times(1)).saveAndFlush(any(SentNotification.class));
        }

        @Test
        void sendsStyledEnglishMailWithCapitalizedAndEscapedDetails() throws Exception {
                JavaMailSender mail = mockMailSender();
                SentNotificationRepository repository = mock(SentNotificationRepository.class);
                WinNotificationListener listener = new WinNotificationListener(mail, repository, "sender@example.com");

                listener.notifyMembers("v2\nevent-id\n" + encode("irem koç") + "\n" + encode("Lotto <Royale>")
                                + "\n" + encode("oyuncular & <b>kazan</b>, ikinci topluluk")
                                + "\nfriend@example.com");

                ArgumentCaptor<MimeMessage> captured = ArgumentCaptor.forClass(MimeMessage.class);
                verify(mail).send(captured.capture());
                MimeMessage message = captured.getValue();
                message.saveChanges();
                assertEquals("A community member just won!", message.getSubject());
                assertEquals("friend@example.com", message.getAllRecipients()[0].toString());
                Part htmlPart = findPart(message, "text/html");
                Part plainPart = findPart(message, "text/plain");
                Part imagePart = findPart(message, "image/jpeg");
                assertNotNull(htmlPart);
                assertNotNull(plainPart);
                assertNotNull(imagePart);
                String html = (String) htmlPart.getContent();
                String plainText = (String) plainPart.getContent();
                assertTrue(html.contains("<strong style=\"color:#4f46e5;\">İrem Koç</strong>"));
                assertTrue(html.contains("<strong style=\"color:#a855f7;\">"
                                + "Oyuncular &amp; &lt;b&gt;kazan&lt;/b&gt;, İkinci topluluk</strong>"));
                assertTrue(html.contains("Lotto &lt;Royale&gt;"));
                assertTrue(html.contains("<strong style=\"color:#000000;\">The Game Platform Team</strong>"));
                assertFalse(html.contains("<b>kazan</b>"));
                assertTrue(html.contains("src=\"cid:game-logo\""));
                assertEquals("<game-logo>", imagePart.getHeader("Content-ID")[0]);
                assertArrayEquals(new ClassPathResource("email/splash-image.jpg").getInputStream().readAllBytes(),
                                imagePart.getInputStream().readAllBytes());
                assertTrue(plainText.contains("İrem Koç from your community Oyuncular"));
                assertTrue(plainText.contains("win of your own"));
                assertFalse(plainText.contains("winner@example.com"));
                verify(repository).saveAndFlush(any(SentNotification.class));
        }

        @Test
        void rejectsMalformedVersionedMessages() {
                JavaMailSender mail = mock(JavaMailSender.class);
                SentNotificationRepository repository = mock(SentNotificationRepository.class);
                WinNotificationListener listener = new WinNotificationListener(mail, repository, "sender@example.com");

                assertThrows(IllegalArgumentException.class,
                                () -> listener.notifyMembers("v2\nevent-id\nbad"));
                verify(mail, org.mockito.Mockito.never()).send(any(MimeMessage.class));
        }

        private JavaMailSender mockMailSender() {
                JavaMailSender mail = mock(JavaMailSender.class);
                when(mail.createMimeMessage()).thenAnswer(invocation ->
                                new MimeMessage(Session.getInstance(new Properties())));
                return mail;
        }

        private Part findPart(Part part, String contentType) throws Exception {
                if (part.isMimeType(contentType)) {
                        return part;
                }
                if (part.isMimeType("multipart/*")) {
                        Multipart multipart = (Multipart) part.getContent();
                        for (int i = 0; i < multipart.getCount(); i++) {
                                Part match = findPart(multipart.getBodyPart(i), contentType);
                                if (match != null) {
                                        return match;
                                }
                        }
                }
                return null;
        }

        private String encode(String value) {
                return Base64.getEncoder().encodeToString(value.getBytes(StandardCharsets.UTF_8));
        }
}
