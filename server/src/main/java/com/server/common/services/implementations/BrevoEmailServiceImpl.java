package com.server.common.services.implementations;

import com.server.common.dtos.EmailMessageDto;
import com.server.common.services.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import sendinblue.ApiClient;
import sibApi.TransactionalEmailsApi;
import sibModel.SendSmtpEmail;
import sibModel.SendSmtpEmailSender;
import sibModel.SendSmtpEmailTo;

@RequiredArgsConstructor
@Service("")
public class BrevoEmailServiceImpl implements EmailService {

  private final ApiClient apiClient;

  @Override
  public void sendEmail(EmailMessageDto dto) {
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
      apiInstance.sendTransacEmail(email);
    } catch (sendinblue.ApiException e) {
      System.out.println("Status Code: " + e.getCode());
      System.out.println("Response Body: " + e.getResponseBody());
      e.printStackTrace();
    }
  }
}
