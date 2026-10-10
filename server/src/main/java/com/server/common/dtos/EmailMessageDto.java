package com.server.common.dtos;

import lombok.Builder;

@Builder
public record EmailMessageDto(
  String fromEmail,
  String fromName,
  String toEmail,
  String toName,
  String subject,
  String htmlBody
) {
}
