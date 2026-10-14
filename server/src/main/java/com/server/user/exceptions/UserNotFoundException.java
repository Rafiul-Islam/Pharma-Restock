package com.server.user.exceptions;

public class UserNotFoundException extends RuntimeException {

  private static final String DEFAULT_MESSAGE = "Invalid user request";

  public UserNotFoundException() {
    this(DEFAULT_MESSAGE);
  }

  public UserNotFoundException(String message) {
    super(message);
  }
}
