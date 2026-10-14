package com.server.auth.services;

import com.server.auth.dtos.*;
import com.server.auth.security.JwtService;
import com.server.common.enums.ApiMessage;
import com.server.exceptions.NotFoundException;
import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import com.server.user.entities.SignupVerificationRecords;
import com.server.user.entities.User;
import com.server.user.exceptions.UserNotFoundException;
import com.server.user.mappers.UserMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Set;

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
    User user = new User();
    user.setId(getCurrentUserId());
    user.setName(getCurrentUserName());
    user.setEmail(getCurrentUserEmail());
    user.setRoles(getCurrentUserRoles());
    user.setPermissions(getCurrentUserPermissions());
    return user;
  }

  public void registerUser(RegisterUserRequest request) {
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

    userService.save(user);
  }

  public void validateSignupUserVerificationToken(SignupUserVerificationLinkValidateRequest request) {
    try {
      String email = jwtService.validateTokenAndExtractTokenSubject(request.getToken());
      SignupVerificationRecords signupVerificationRecords = signupVerificationRecordsService.getByToken(request.getToken())
        .orElseThrow(() -> new NotFoundException("Signup user verification record not found"));
      log.info("Signup user verification record found for {}", email);

      if (!signupVerificationRecords.getUserEmail().equals(email) || !signupVerificationRecords.getToken().equals(request.getToken())) {
        log.error("Token {} or email {} does not match", request.getToken(), email);
        throw new BadCredentialsException("Invalid signup user verification token");
      }

    } catch (Exception e) {
      log.error("Invalid signup user verification token", e);
      throw new IllegalArgumentException("Your signup email verification link is invalid");
    }
  }

  @Transactional
  public LoginResponse loginWithUserVerificationToken(LoginWithEmailVerificationTokenRequest loginRequest) {
    SignupUserVerificationLinkValidateRequest loginWithEmailVerificationTokenRequest = new SignupUserVerificationLinkValidateRequest();
    loginWithEmailVerificationTokenRequest.setToken(loginRequest.getToken());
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
    userService.save(user);
    log.info("Set the user verification status verified");

    signupVerificationRecordsService.deleteByToken(loginRequest.getToken());
    log.info("Delete user record from user email verification table");

    var accessToken = jwtService.generateAccessToken(user).toString();
    var refreshToken = jwtService.generateRefreshToken(user).toString();
    log.info("Generate user access token and refresh token");

    return getLoginResponse(user, accessToken, refreshToken);
  }

  public LoginResponse login(LoginRequest request) {
    authenticationManager.authenticate(
      new UsernamePasswordAuthenticationToken(
        request.getEmail(),
        request.getPassword()
      )
    );
    User user = userService.getUserByEmail(request.getEmail()).orElseThrow(UserNotFoundException::new);
    validateVerification(user);

    var accessToken = jwtService.generateAccessToken(user).toString();
    var refreshToken = jwtService.generateRefreshToken(user).toString();

    return getLoginResponse(user, accessToken, refreshToken);
  }

  private LoginResponse getLoginResponse(User user, String accessToken, String refreshToken) {
    LoginResponse response = userMapper.convertTo(user, new LoginResponse());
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

    String newAccessToken = jwtService.generateAccessToken(user).toString();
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

  private void validateVerification(User user) {
    if (!user.getIsVerified()) throw new AccessDeniedException(ApiMessage.AUTH_USER_NOT_VERIFIED_MESSAGE.getMessage());
  }
}
