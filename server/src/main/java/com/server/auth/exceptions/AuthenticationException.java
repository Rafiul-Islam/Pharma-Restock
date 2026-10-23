package com.server.auth.exceptions;

public class AuthenticationException extends RuntimeException {
  public AuthenticationException(String message) {
    super(message);
  }

  public AuthenticationException() {
    super("Required authentication. Please login to continue.");
  }
}
