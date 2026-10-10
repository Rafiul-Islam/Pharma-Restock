package com.server.common.exceptions;

import com.server.common.enums.ApiMessage;

public class EmailSendingException extends RuntimeException {

  public EmailSendingException(String message) {
    super(message);
  }

  public EmailSendingException() {
    super(ApiMessage.SEND_FAIL_SIGNUP_EMAIL.getMessage());
  }
}
