package com.server.common.services.implementations;

import com.server.common.dtos.EmailMessageDto;
import com.server.common.services.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Slf4j
@RequiredArgsConstructor
@Service("gmail")
public class GmailEmailServiceImpl implements EmailService {

  private final JavaMailSender mailSender;

  @Override
  public void sendEmail(EmailMessageDto dto) {
    log.info("Attempting to send email via SMTP. Subject: '{}', To: '{}'",
      dto.subject(), dto.toEmail());

    try {
      MimeMessage message = mailSender.createMimeMessage();
      MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

      helper.setFrom(dto.fromEmail());
      helper.setTo(dto.toEmail());
      helper.setSubject(dto.subject());
      helper.setText(dto.htmlBody(), true);

      mailSender.send(message);
      log.info("Successfully sent email via SMTP. To: '{}', Subject: '{}'", dto.toEmail(), dto.subject());

    } catch (MessagingException e) {

      log.error("Failed to construct email message for recipient: '{}', Subject: '{}'. Error: {}", dto.toEmail(), dto.subject(), e.getMessage(), e);
      throw new RuntimeException("Failed to send email via Gmail", e);

    } catch (MailException e) {

      log.error("SMTP server failed to send email to recipient: '{}', Subject: '{}'. Error: {}", dto.toEmail(), dto.subject(), e.getMessage(), e);
      throw new RuntimeException("Failed to send email via Gmail", e);

    }
  }
}
