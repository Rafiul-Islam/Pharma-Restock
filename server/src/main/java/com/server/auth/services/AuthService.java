package com.server.auth.services;

import com.server.auth.dtos.*;
import com.server.auth.entities.ActiveToken;
import com.server.auth.repositories.ActiveTokenRepository;
import com.server.auth.security.Jwt;
import com.server.auth.security.JwtService;
import com.server.common.enums.ApiMessage;
import com.server.common.exceptions.NotFoundException;
import com.server.user.entities.*;
import com.server.user.exceptions.UserNotFoundException;
import com.server.user.mappers.UserMapper;
import com.server.user.services.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

@Slf4j
@RequiredArgsConstructor
@Service
public class AuthService {
  private final JwtService jwtService;
  private final SignupVerificationRecordsService signupVerificationRecordsService;
  private final AuthenticationManager authenticationManager;
  private final UserService userService;
  private final UserMapper userMapper;
  private final ResetPasswordRecordsService resetPasswordRecordsService;
  private final PasswordEncoder passwordEncoder;
  private final SignupEmailService signupEmailService;
  private final ResetPasswordEmailService resetPasswordEmailService;
  private final ActiveTokenRepository activeTokenRepository;

  public Long getCurrentUserId() {
    return jwtService.getJwt().getUserId();
  }

  public String getCurrentUserEmail() {
    return jwtService.getJwt().getClaims().get("email", String.class);
  }

  public String getCurrentUserName() {
    return jwtService.getJwt().getClaims().get("name", String.class);
  }

  public Set<Role> getCurrentUserRoles() {
    return jwtService.getJwt().getClaims().get("roles", Set.class);
  }

  public Set<Permission> getCurrentUserPermissions() {
    return jwtService.getJwt().getClaims().get("permissions", Set.class);
  }

  public User getCurrentUser() {
    return userService.getUserById(getCurrentUserId()).orElseThrow(UserNotFoundException::new);
  }

  public void registerUser(UserRegistrationRequest request) {
    String email = request.getEmail();
    userService.getUserByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.AUTH_USER_EMAIL_DUPLICATION_MESSAGE.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    var shopOwnerRole = userService.getRoleByName(com.server.user.enums.Role.SHOP_OWNER);
    var rolePermissions = shopOwnerRole.getPermissions();
    user.addRole(shopOwnerRole);
    user.addPermissions(rolePermissions);

    try {
      signupEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }

    userService.createUser(user);
  }

  @Transactional
  public LoginServiceResponse loginWithUserVerificationToken(LoginWithEmailVerificationTokenRequest loginRequest) {
    TokenValidateRequest loginWithEmailVerificationTokenRequest = new TokenValidateRequest();
    loginWithEmailVerificationTokenRequest.setToken(loginRequest.getToken());
    loginWithEmailVerificationTokenRequest.setEmail(loginRequest.getEmail());
    validateSignupUserVerificationToken(loginWithEmailVerificationTokenRequest);
    log.info("Signup user verification token validated successfully");

    authenticationManager.authenticate(
      new UsernamePasswordAuthenticationToken(
        loginRequest.getEmail(),
        loginRequest.getPassword()
      )
    );

    User user = userService.getUserByEmail(loginRequest.getEmail()).orElseThrow(() -> new UserNotFoundException("User not found"));
    user.setIsVerified(true);
    userService.createUser(user);
    log.info("Set the user verification status verified");

    signupVerificationRecordsService.deleteByToken(loginRequest.getToken());
    log.info("Delete user record from user email verification table");

    var accessToken = issueAccessToken(user);
    var refreshToken = jwtService.generateRefreshToken(user).toString();
    log.info("Generate user access token and refresh token");

    return getLoginResponse(user, accessToken, refreshToken);
  }

  public LoginServiceResponse login(LoginRequest request) {
    String clientIp = getClientIp();
    log.info("Login attempt initiated for email: [{}] from IP: [{}]", request.getEmail(), clientIp);

    try {
      authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(
          request.getEmail(),
          request.getPassword()
        )
      );
      log.info("Credentials authenticated successfully for email: [{}] from IP: [{}]", request.getEmail(), clientIp);
    } catch (Exception e) {
      log.warn("Authentication failed for email: [{}] from IP: [{}] - Reason: {}", request.getEmail(), clientIp, e.getMessage());
      throw e;
    }

    User user = userService.getUserByEmail(request.getEmail())
      .orElseThrow(() -> {
        log.error("CRITICAL: User not found post-authentication for email: [{}] from IP: [{}]", request.getEmail(), clientIp);
        return new UserNotFoundException();
      });

    log.debug("Validating account verification status for user ID: [{}]", user.getId());
    validateVerification(user);

    var accessToken = issueAccessToken(user);
    var refreshToken = jwtService.generateRefreshToken(user).toString();

    log.info("Login completed successfully for user ID: [{}] (Email: [{}]) from IP: [{}]",
      user.getId(), request.getEmail(), clientIp);

    return getLoginResponse(user, accessToken, refreshToken);
  }

  private String issueAccessToken(User user) {
    Jwt jwt = jwtService.generateAccessToken(user);
    log.info("New access token generated: {}", jwt.toString());

    UUID uuid = UUID.fromString(jwt.getJti());
    LocalDateTime jwtExpiration = jwt.getExpiration();
    ActiveToken activeToken = new ActiveToken(uuid, jwtExpiration);
    ActiveToken savedActiveToken = activeTokenRepository.save(activeToken);
    log.info("Saved Active Token Record: {}", savedActiveToken);

    return jwt.toString();
  }

  private LoginServiceResponse getLoginResponse(User user, String accessToken, String refreshToken) {
    LoginServiceResponse response = userMapper.convertTo(user, new LoginServiceResponse());
    response.setAccessToken(accessToken);
    response.setRefreshToken(refreshToken);
    log.info("Login response ready");
    return response;
  }

  public String refresh(RefreshTokenRequest request) {
    var userId = jwtService.validateTokenAndExtractTokenSubject(request.getRefreshToken());
    log.info("Validate token successfully and extract the token subject. User ID: {}", userId);

    var user = userService.getUserById(Long.parseLong(userId)).orElseThrow(UserNotFoundException::new);
    log.info("Validate the ID with user data.");

    String newAccessToken = issueAccessToken(user);
    log.info("New access token generated successfully. Token: {}", newAccessToken);

    return newAccessToken;
  }

  public void forgotPassword(ForgotPasswordRequest request) {
    User user = userService.getUserByEmail(request.getEmail()).orElseThrow(UserNotFoundException::new);
    validateVerification(user);

    try {
      resetPasswordEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }
  }

  @Transactional
  public void resetPassword(ResetPasswordRequest request) {
    validatePasswordsEquality(request.getNewPassword(), request.getConfirmPassword());
    log.info("Passwords validated successfully");

    validateResetPasswordToken(new TokenValidateRequest(request.getToken(), request.getEmail()));
    log.info("Reset password token validated successfully");

    String userEmail = jwtService.validateTokenAndExtractTokenSubject(request.getToken());
    User existingUser = userService.getUserByEmail(userEmail).orElseThrow(() -> new BadCredentialsException("Invalid reset password token"));
    existingUser.setPassword(passwordEncoder.encode(request.getNewPassword()));
    userService.createUser(existingUser);
    log.info("Password reset successfully for {}", userEmail);

    resetPasswordRecordsService.deleteByToken(request.getToken());
    log.info("Reset password record deleted for {}", userEmail);
  }

  private void validateVerification(User user) {
    if (!user.getIsVerified()) throw new AccessDeniedException(ApiMessage.AUTH_USER_NOT_VERIFIED_MESSAGE.getMessage());
  }

  public void validateSignupUserVerificationToken(TokenValidateRequest request) {
    try {
      String email = jwtService.validateTokenAndExtractTokenSubject(request.getToken());
      if (!email.equals(request.getEmail())) {
        log.info("Token email {} and user email {} are not same.", email, request.getEmail());
        throw new IllegalArgumentException("Invalid signup user verification link");
      }
      SignupVerificationRecords signupVerificationRecords = signupVerificationRecordsService.getByToken(request.getToken())
        .orElseThrow(() -> new NotFoundException("Invalid signup user verification link"));
      log.info("Signup user verification record found for {}", email);

      if (!signupVerificationRecords.getUserEmail().equals(email) || !signupVerificationRecords.getToken().equals(request.getToken())) {
        log.error("Token {} or email {} does not match in signup email verification record", request.getToken(), email);
        throw new BadCredentialsException("Invalid signup user verification link");
      }

    } catch (Exception e) {
      log.error("Invalid signup user verification token", e);
      throw new IllegalArgumentException("Invalid signup user verification link");
    }
  }

  public void validateResetPasswordToken(TokenValidateRequest request) {
    try {
      String token = request.getToken();
      String userEmail = request.getEmail();
      String email = jwtService.validateTokenAndExtractTokenSubject(token);

      if (!email.equals(request.getEmail())) {
        log.info("Token email {} and user email {} are not same.", email, userEmail);
        throw new IllegalArgumentException("Invalid reset password link");
      }

      ResetPasswordRecords resetPasswordRecords = resetPasswordRecordsService.getByToken(token).orElseThrow(() -> new IllegalArgumentException("Invalid reset password link"));
      log.info("Reset password record found for {}", email);

      if (!resetPasswordRecords.getUserEmail().equals(email) || !resetPasswordRecords.getToken().equals(token)) {
        log.error("Token {} or email {} does not match in reset password record", token, email);
        throw new IllegalArgumentException("Invalid reset password link");
      }

    } catch (Exception e) {
      log.error("Invalid reset password token", e);
      throw new IllegalArgumentException("Invalid reset password link");
    }
  }

  private void validatePasswordsEquality(String password, String confirmPassword) {
    if (!password.equals(confirmPassword)) {
      log.error("'{}' and '{}' Passwords do not match", password, confirmPassword);
      throw new IllegalArgumentException("Passwords do not match");
    }
  }

  private String getClientIp() {
    try {
      ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
      if (attributes != null) {
        HttpServletRequest httpRequest = attributes.getRequest();
        String xForwardedFor = httpRequest.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
          return xForwardedFor.split(",")[0].trim();
        }
        return httpRequest.getRemoteAddr();
      }
    } catch (Exception e) {
      log.debug("Could not retrieve request attributes to determine client IP", e);
    }
    return "UNKNOWN";
  }
}
