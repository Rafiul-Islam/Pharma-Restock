package com.server.common.services.implementations;

import com.server.common.dtos.EmailMessageDto;
import com.server.common.services.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service("gmail")
public class GmailEmailServiceImpl implements EmailService {

  private final JavaMailSender mailSender;

  @Override
  public void sendEmail(EmailMessageDto dto) {
    try {
      MimeMessage message = mailSender.createMimeMessage();
      MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

      helper.setFrom(dto.fromEmail());
      helper.setTo(dto.toEmail());
      helper.setSubject(dto.subject());
      helper.setText(dto.htmlBody(), true);

      mailSender.send(message);
    } catch (MessagingException e) {
      throw new RuntimeException("Failed to send email via Gmail", e);
    }
  }
}
