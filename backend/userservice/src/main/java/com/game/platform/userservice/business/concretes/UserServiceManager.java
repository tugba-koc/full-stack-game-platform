package com.game.platform.userservice.business.concretes;

import java.util.List;
import java.util.Locale;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.HtmlUtils;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;

import com.game.platform.userservice.business.abstracts.UserService;
import com.game.platform.userservice.business.dto.requests.UserForgetPasswordRequest;
import com.game.platform.userservice.business.dto.requests.UserLoginRequest;
import com.game.platform.userservice.business.dto.requests.UserRegisterRequest;
import com.game.platform.userservice.business.dto.responses.TokenValidationResponse;
import com.game.platform.userservice.business.dto.responses.UserForgetPasswordResponse;
import com.game.platform.userservice.business.dto.responses.UserLoginResponse;
import com.game.platform.userservice.business.dto.responses.UserLogoutResponse;
import com.game.platform.userservice.business.dto.responses.UserProfileResponse;
import com.game.platform.userservice.business.dto.responses.UserRegisterResponse;
import com.game.platform.userservice.dataAccess.abstracts.UserRepository;
import com.game.platform.userservice.entities.concretes.User;
import com.game.platform.userservice.security.JwtTokenProvider;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
@RequiredArgsConstructor
public class UserServiceManager implements UserService {
        private final AuthenticationManager authenticationManager;
        private final JwtTokenProvider jwtTokenProvider;
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;
        private final JavaMailSender mailSender;

        @Override
        public UserProfileResponse getCurrentUser(String token) {
                TokenValidationResponse tokenValidationResponse = validateToken(token);
                if (!tokenValidationResponse.isValid() || tokenValidationResponse.getUserId() == null) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid bearer token");
                }
                String userId = tokenValidationResponse.getUserId();
                log.info("Fetching current user with ID: {}", userId);
                User user = userRepository.findById(userId)
                                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

                log.info("User fetched successfully: {}", user.getId());
                return UserProfileResponse.builder()
                                .userId(user.getId())
                                .email(user.getEmail())
                                .firstName(user.getFirstName())
                                .lastName(user.getLastName())
                                .build();
        }

        @Override
        public List<UserProfileResponse> getProfilesByEmails(List<String> emails) {
                List<String> normalizedEmails = emails.stream()
                                .map(String::trim)
                                .map(email -> email.toLowerCase(Locale.ROOT))
                                .distinct()
                                .toList();
                if (normalizedEmails.isEmpty()) {
                        return List.of();
                }
                return userRepository.findAllByNormalizedEmails(normalizedEmails)
                                .stream()
                                .map(user -> UserProfileResponse.builder()
                                                .userId(user.getId())
                                                .email(user.getEmail())
                                                .firstName(user.getFirstName())
                                                .lastName(user.getLastName())
                                                .build())
                                .toList();
        }

        @Override
        public UserRegisterResponse register(UserRegisterRequest userRegisterRequest) {
                boolean isEmailExist = userRepository.existsByEmail(userRegisterRequest.getEmail());
                if (isEmailExist) {
                        throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_CONTENT, "Email already exists");
                }

                User user = User.builder()
                                .email(userRegisterRequest.getEmail())
                                .firstName(userRegisterRequest.getFirstName())
                                .lastName(userRegisterRequest.getLastName())
                                .password(passwordEncoder.encode(userRegisterRequest.getPassword())) // TODO: add unique
                                                                                                     // value
                                .build();

                userRepository.save(user);

                return UserRegisterResponse.builder()
                                .status("OK")
                                .requestId(userRegisterRequest.getRequestId())
                                .email(user.getEmail())
                                .userId(user.getId())
                                .firstName(user.getFirstName())
                                .lastName(user.getLastName())
                                .build();
        }

        @Override
        public boolean existsByUserId(String userId) {
                return userRepository.existsById(userId);
        }

        @Override
        public UserLoginResponse login(UserLoginRequest authRequest) {
                try {
                        Authentication authentication = authenticationManager.authenticate(
                                        new UsernamePasswordAuthenticationToken(
                                                        authRequest.getEmail(),
                                                        authRequest.getPassword()));

                        try {
                                User user = userRepository.findByEmail(authRequest.getEmail()).orElseThrow();
                                String token = jwtTokenProvider.generateToken(authentication, user.getId());

                                return UserLoginResponse.builder()
                                                .status("SUCCESS")
                                                .requestId(authRequest.getRequestId())
                                                .token(token)
                                                .userId(user.getId())
                                                .email(user.getEmail())
                                                .firstName(user.getFirstName())
                                                .lastName(user.getLastName())
                                                .build();
                        } catch (Exception e) {
                                log.error("Login failed: {}", e.getMessage());
                                throw new ResponseStatusException(
                                                HttpStatus.UNPROCESSABLE_CONTENT,
                                                "There is no user with this email",
                                                e);
                        }

                } catch (Exception e) {
                        log.error("Login failed: {}", e.getMessage());
                        if (e instanceof ResponseStatusException responseStatusException) {
                                throw responseStatusException;
                        }
                        throw new ResponseStatusException(
                                        HttpStatus.UNPROCESSABLE_CONTENT,
                                        "Invalid credentials",
                                        e);
                }
        }

        @Override
        public TokenValidationResponse validateToken(String token) {
                log.info("Token validation request");

                boolean valid = jwtTokenProvider.validateToken(token);

                if (valid) {
                        String email = jwtTokenProvider.getEmailFromToken(token);
                        String role = jwtTokenProvider.getRoleFromToken(token);
                        String userId = userRepository.findByEmail(email)
                                        .map(User::getId)
                                        .orElse(null);
                        log.info("Token is valid for userId: {}", userId);

                        return TokenValidationResponse.builder()
                                        .valid(true)
                                        .email(email)
                                        .role(role)
                                        .userId(userId)
                                        .build();
                }

                return TokenValidationResponse.builder()
                                .valid(false)
                                .build();

        }

        @Override
        public UserForgetPasswordResponse forgetPassword(UserForgetPasswordRequest forgetPasswordRequest) {
                if (!forgetPasswordRequest.getPassword().equals(forgetPasswordRequest.getConfirmPassword())) {
                        log.error("ForgetPassword failed: Passwords do not match.");
                        throw new IllegalArgumentException("Passwords do not match");
                }

                User user = userRepository.findByEmail(forgetPasswordRequest.getEmail())
                                .orElseThrow(() -> {
                                        log.error("ForgetPassword failed: No user found with email {}",
                                                        forgetPasswordRequest.getEmail());
                                        return new RuntimeException("There is no user with this email");
                                });

                user.setPassword(passwordEncoder.encode(forgetPasswordRequest.getPassword()));
                userRepository.save(user);

                return UserForgetPasswordResponse.builder()
                                .email(user.getEmail())
                                .status("SUCCESS")
                                .build();
        }

        @Override
        public UserLogoutResponse logout(String requestId) {
                SecurityContextHolder.clearContext();
                return UserLogoutResponse.builder()
                                .status("SUCCESS")
                                .requestId(requestId)
                                .build();
        }

        @Override
        public void deleteAccount(String token) {
                TokenValidationResponse tokenValidationResponse = validateToken(token);
                if (!tokenValidationResponse.isValid() || tokenValidationResponse.getUserId() == null) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid bearer token");
                }
                userRepository.deleteById(tokenValidationResponse.getUserId());
        }

        @Override
        @CircuitBreaker(name = "mailServiceCircuitBreaker", fallbackMethod = "sendFriendInvitationFallback")
        public void sendFriendInvitation(String inviterEmail, String recipientEmail) {
                log.info("Sending friend invitation from {} to {}", inviterEmail, recipientEmail);

                try {
                        MimeMessage message = mailSender.createMimeMessage();
                        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

                        String inviter = HtmlUtils.htmlEscape(inviterEmail);

                        helper.setTo(recipientEmail);
                        helper.setSubject("Game Platform'a Davetlisin!");

                        helper.setText("""
                                        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;
                                                    color: #1f2937; text-align: center;">
                                                                    <div style="font-size: 24px; font-weight: bold; color: #d7263d;
                                                                                         margin: 12px 0 20px;">Game Platform</div>

                                            <h1 style="color: #2563eb; margin-bottom: 12px;">Oyuna Katıl!</h1>

                                            <p style="font-size: 16px; line-height: 1.6;">
                                                <strong>%s</strong> seni Game Platform'a davet etti.
                                            </p>

                                            <p style="font-size: 15px; line-height: 1.6;">
                                                Game Platform'da arkadaşlarınla bağlantı kurabilir,
                                                birlikte oynayabilir ve yeni oyunlar keşfedebilirsin.
                                            </p>

                                            <a href="https://your-game-platform-url.com/register"
                                               style="display: inline-block; margin: 16px 0; padding: 12px 24px;
                                                      background: #2563eb; color: #ffffff; text-decoration: none;
                                                      border-radius: 6px; font-weight: bold;">
                                                Hesap Oluştur
                                            </a>
                                        </div>
                                        """
                                        .formatted(inviter), true);

                        mailSender.send(message);
                } catch (Exception exception) {
                        log.error("Friend invitation email could not be sent to {}", recipientEmail, exception);
                        throw new IllegalStateException("Friend invitation email could not be sent", exception);
                }
        }

        public void sendFriendInvitationFallback(
                        String inviterEmail,
                        String recipientEmail,
                        Throwable cause) {
                log.error("Mail service circuit breaker is open for invitation to {}", recipientEmail, cause);
                throw new IllegalStateException("Mail service is temporarily unavailable", cause);
        }

}
