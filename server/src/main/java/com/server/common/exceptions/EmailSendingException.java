package com.server.common.exceptions;

import com.server.common.enums.ApiMessage;

public class EmailSendingException extends RuntimeException {

  public EmailSendingException(String message) {
    super(message);
  }

  public EmailSendingException() {
    super(ApiMessage.AUTH_SIGNUP_EMAIL_SEND_FAIL.getMessage());
  }
}
