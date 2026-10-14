package com.server.common.enums;

public enum ApiMessage {
  AUTH_USER_REGISTRATION_SUCCESS_MESSAGE("A verification email sent to you with a verification link. Please verify your email by login with this link."),
  AUTH_USER_LOGIN_SUCCESS_MESSAGE("User logged in successfully."),
  AUTH_SIGNUP_EMAIL_SEND_FAIL("Failed to send signup email verification email."),
  AUTH_SIGNUP_EMAIL_SEND_SUCCESS("An email has been sent to this email address with a verification link."),
  AUTH_RESET_PASSWORD_EMAIL_SEND_SUCCESS("If any user registered with this email, an email has been sent to this email address with a reset password link"),
  AUTH_LOGIN_SUCCESS("Successfully Logged in"),
  AUTH_TOKEN_REFRESH_SUCCESS_MESSAGE("New accessToken generated"),
  AUTH_USER_EMAIL_DUPLICATION_MESSAGE("An account with this email address already exists."),
  AUTH_USER_VERIFICATION_SUCCESS_MESSAGE("Now you are a verified user"),
  AUTH_USER_NOT_VERIFIED_MESSAGE("You are not a verified user"),

  USER_NOT_FOUND_MESSAGE("User account not found."),

  USER_ROLE_NOT_FOUND_MESSAGE("Specified user role was not found."),

  HEALTH_CHECK_SUCCESS_MESSAGE("Service is healthy and operational."),

  GENERIC_ERROR_MESSAGE("An unexpected error occurred. Please try again later.");


  private final String message;

  ApiMessage(String message) {
    this.message = message;
  }

  public String getMessage() {
    return message;
  }
}
