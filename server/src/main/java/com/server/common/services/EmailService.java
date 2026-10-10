package com.server.common.services;

import com.server.common.dtos.EmailMessageDto;

public interface EmailService {
  void sendEmail(EmailMessageDto emailMessageDto);
}
