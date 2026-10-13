package com.server.common.enums;

public enum ApiMessage {
  USER_REGISTERED_SUCCESS("Account registration initiated. A verification link will be sent to your email address within 24 hours. Please follow the instructions in the email to activate your account."),
  USER_LOGIN_SUCCESS("User logged in successfully."),
  SEND_FAIL_SIGNUP_EMAIL("Failed to send signup email verification email."),
  SEND_SUCCESS_SIGNUP_EMAIL("An email has been sent to this email address with a verification link."),

  USER_NOT_FOUND("User account not found."),
  USER_EMAIL_DUPLICATION("An account with this email address already exists."),

  ROLE_NOT_FOUND("Specified user role was not found."),

  HEALTH_CHECK_PASSED("Service is healthy and operational."),

  GENERIC_ERROR_MESSAGE("An unexpected error occurred. Please try again later.");


  private final String message;

  ApiMessage(String message) {
    this.message = message;
  }

  public String getMessage() {
    return message;
  }
}
