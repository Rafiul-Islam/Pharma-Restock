package com.server.common.services.implementations;

import com.server.common.dtos.EmailMessageDto;
import com.server.common.services.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import sendinblue.ApiClient;
import sibApi.TransactionalEmailsApi;
import sibModel.CreateSmtpEmail;
import sibModel.SendSmtpEmail;
import sibModel.SendSmtpEmailSender;
import sibModel.SendSmtpEmailTo;

@Slf4j
@RequiredArgsConstructor
@Service("brevo")
public class BrevoEmailServiceImpl implements EmailService {

  private final ApiClient apiClient;

  @Override
  public void sendEmail(EmailMessageDto dto) {
    log.info("Attempting to send transactional email. Subject: '{}', To: '{}'", dto.subject(), dto.toEmail());

    TransactionalEmailsApi apiInstance = new TransactionalEmailsApi(apiClient);

    SendSmtpEmail email = new SendSmtpEmail();

    email.setSender(new SendSmtpEmailSender()
      .email(dto.fromEmail())
      .name(dto.fromName()));

    email.addToItem(new SendSmtpEmailTo()
      .email(dto.toEmail())
      .name(dto.toName()));

    email.setSubject(dto.subject());
    email.setHtmlContent(dto.htmlBody());

    try {

      CreateSmtpEmail result = apiInstance.sendTransacEmail(email);
      log.info("Successfully sent email via Brevo. Message ID: '{}', To: '{}'", result.getMessageId(), dto.toEmail());

    } catch (sendinblue.ApiException e) {

      log.error("Failed to send email via Brevo. To: '{}', Subject: '{}', Status Code: {}, Response Body: {}", dto.toEmail(), dto.subject(), e.getCode(), e.getResponseBody(), e);
      throw new RuntimeException("Failed to send email via Brevo", e);

    }
  }
}
