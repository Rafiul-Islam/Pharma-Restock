package com.server.auth.services;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import sendinblue.ApiClient;
import sibApi.TransactionalEmailsApi;
import sibModel.SendSmtpEmail;
import sibModel.SendSmtpEmailSender;
import sibModel.SendSmtpEmailTo;

import java.io.IOException;

@Service
@RequiredArgsConstructor
public class BrevoPasswordResetEmailService {

  private final ApiClient apiClient;

  @Value("${spring.mail.username}")
  String FROM_EMAIL;

  public void sendPasswordResetEmail(String toEmail, String userName, String resetPasswordLink) throws MessagingException, IOException {
    TransactionalEmailsApi apiInstance = new TransactionalEmailsApi(apiClient);

    String htmlContent = loadHtmlTemplate();

    htmlContent = htmlContent.replace("{{userName}}", userName);
    htmlContent = htmlContent.replace("{{resetUrl}}", resetPasswordLink);

    SendSmtpEmail email = new SendSmtpEmail();

    email.setSender(new SendSmtpEmailSender()
      .email(FROM_EMAIL)
      .name("Rafiul Islam"));

    email.addToItem(new SendSmtpEmailTo()
      .email(toEmail)
      .name(userName));

    email.setSubject("TaskBuddy Password Reset Instructions");
    email.setHtmlContent(htmlContent);

    try {
      apiInstance.sendTransacEmail(email);
    } catch (sendinblue.ApiException e) {
      System.out.println("Status Code: " + e.getCode());
      System.out.println("Response Body: " + e.getResponseBody());
      e.printStackTrace();
    }
  }

  @Value("classpath:/templates/password-reset-email.html")
  private org.springframework.core.io.Resource templateResource;

  private String loadHtmlTemplate() throws IOException {
    try (java.io.InputStream inputStream = templateResource.getInputStream()) {
      return new String(inputStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
    }
  }
}
