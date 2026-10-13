package com.server.auth.schedulers;

import com.server.auth.security.JwtService;
import com.server.user.services.SignupVerificationRecordsService;
import com.server.user.services.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SignupEmailVerificationRecordRemoveScheduler {

  private static final Logger log = LoggerFactory.getLogger(SignupEmailVerificationRecordRemoveScheduler.class);
  private final SignupVerificationRecordsService signupVerificationRecordsService;
  private final JwtService jwtService;
  private final UserService userService;

  @Transactional
  @Scheduled(fixedRateString = "#{T(Long).parseLong('${app.mail.jwt-token.expiration-in-seconds}') * 1000}")
  void RemoveSignupEmailVerificationInvalidTokenRecord() {
    signupVerificationRecordsService.getAll().forEach(record -> {
      boolean tokenExpired = jwtService.isTokenExpired(record.getToken());
      if (tokenExpired) {
        signupVerificationRecordsService.deleteByToken(record.getToken());
        log.info("Remove table row from sign email verification record where token is: {}", record.getToken());

        userService.deleteByEmail(record.getUserEmail());
        log.info("Remove table row from users table where email is: {}. Cz this user does not verify his/her email within time.", record.getUserEmail());
      }
    });
  }
}
