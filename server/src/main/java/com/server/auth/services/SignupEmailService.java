package com.server.auth.services;

import com.server.auth.security.JwtConfig;
import com.server.common.dtos.EmailMessageDto;
import com.server.common.services.EmailService;
import com.server.user.entities.SignupVerificationRecords;
import com.server.user.entities.User;
import com.server.user.repositories.UserRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.Map;
import java.util.Optional;

@Slf4j
@Service
public class SignupEmailService {
  @Value("${app.mail.jwt-token.expiration-in-seconds}")
  long TOKEN_EXPIRY_TIME_IN_SECONDS;

  @Value("${app.frontend-url}")
  String FRONTEND_WEB_BASE_URL;

  @Value("${spring.mail.username}")
  String FROM_EMAIL;

  @Value("${app.mail.signup-email.fromEmail}")
  String FROM_NAME;

  @Value("${app.mail.signup-email.subject}")
  String SUBJECT;

  @Value("classpath:/templates/signup-email.html")
  private org.springframework.core.io.Resource templateResource;

  private final JwtConfig jwtConfig;
  private final EmailService emailService;
  private final SignupVerificationRecordsService signupVerificationRecordsService;
  private final UserRepository userRepository;

  public SignupEmailService(
    Map<String, EmailService> emailServiceMap,
    @Value("${app.mail.signup-email.sendVia}") String sendVia,
    SignupVerificationRecordsService signupVerificationRecordsService,
    UserRepository userRepository,
    JwtConfig jwtConfig
  ) {
    this.emailService = emailServiceMap.get(sendVia.toLowerCase());
    if (this.emailService == null) {
      throw new IllegalStateException("No EmailService bean found for provider: " + sendVia);
    }

    this.signupVerificationRecordsService = signupVerificationRecordsService;
    this.userRepository = userRepository;
    this.jwtConfig = jwtConfig;
  }

  public EmailMessageDto getSendEmailDto(String toEmail, String toName, String userVerificationLink) throws IOException {

    String htmlContent = loadHtmlTemplate();

    htmlContent = htmlContent.replace("{{userName}}", toName);
    htmlContent = htmlContent.replace("{{userVerificationLink}}", userVerificationLink);

    return EmailMessageDto.builder()
      .fromEmail(FROM_EMAIL)
      .fromName(FROM_NAME)
      .toEmail(toEmail)
      .toName(toName)
      .subject(SUBJECT)
      .htmlBody(htmlContent)
      .build();
  }

  private String loadHtmlTemplate() throws IOException {
    try (java.io.InputStream inputStream = templateResource.getInputStream()) {
      return new String(inputStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
    }
  }

  private String getSignupEmailVerificationLink(String token) {
    return FRONTEND_WEB_BASE_URL + "/signin?email-verification-token=" + token;
  }

  String validateAndGenerateToken(User user) {
    String email = user.getEmail();
    Long userId = user.getId();
    Optional<SignupVerificationRecords> existing = signupVerificationRecordsService.getByEmail(email);

    // 1. If existing and still valid (not expired) → block resend
    if (existing.isPresent() && existing.get().getExpiresAt().isAfter(LocalDateTime.now())) {
      log.info("A signup user verification email has already been sent to {}", email);
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A signup user verification email has already been sent.");
    }

    // 2. If expired → delete old record
    existing.ifPresent(record -> {
      if (record.getExpiresAt().isBefore(LocalDateTime.now())) {
        log.info("Signup user verification record expired for {}", email);
        userRepository.deleteByEmail(email);
        log.info("User with email {} deleted successfully", email);
        signupVerificationRecordsService.deleteByToken(record.getToken());
        log.info("Signup user verification record deleted for {}", email);
      }
    });

    // 3. Generate new token
    return generateSignupEmailVerificationToken(email);
  }

  public String generateSignupEmailVerificationToken(String email) {
    return Jwts.builder()
      .subject(email)
      .issuedAt(new Date())
      .expiration(new Date(System.currentTimeMillis() + TOKEN_EXPIRY_TIME_IN_SECONDS * 1000))
      .signWith(jwtConfig.getSecretKey(), SignatureAlgorithm.HS256)
      .compact();
  }

  public void sendEmail(User user) throws IOException {
    String email = user.getEmail();
    String token = validateAndGenerateToken(user);
    log.info("Signup Email verification token - {}", token);

    SignupVerificationRecords record = SignupVerificationRecords.builder()
      .token(token)
      .userEmail(email)
      .expiresAt(LocalDateTime.now().plusSeconds(TOKEN_EXPIRY_TIME_IN_SECONDS / 1000))
      .build();
    log.info("Signup user verification record created for {}", email);

    signupVerificationRecordsService.save(record);
    log.info("Signup user verification record save to table for {}", email);

    String signupEmailVerificationLink = getSignupEmailVerificationLink(token);
    log.info("Signup Email verification link - {}", signupEmailVerificationLink);

    EmailMessageDto emailDto = getSendEmailDto(email, user.getName(), signupEmailVerificationLink);
    log.info("Signup Email Info ready for - {}", emailDto.toEmail());

    emailService.sendEmail(emailDto);
    log.info("Signup User verification Email Has Been Sent To: {}", emailDto.toEmail());
  }
}
