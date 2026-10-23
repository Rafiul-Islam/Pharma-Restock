package com.server.auth.exceptions;

public class AuthorizationException extends RuntimeException {
  public AuthorizationException(String message) {
    super(message);
  }

  public AuthorizationException() {
    super("You are not authorize to perform this task");
  }
}
