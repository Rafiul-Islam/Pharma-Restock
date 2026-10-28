package com.server.medicine_restock_cart.services;

import com.server.common.dtos.EmailMessageDto;
import com.server.common.services.EmailService;
import com.server.medicine_restock_cart.dtos.MedicineRestockCartItemDto;
import com.server.shop.dtos.ShopDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class RestockOrderEmailService {
  @Value("${spring.mail.username}")
  private String fromEmail;

  @Value("${app.mail.cart-delivery.fromEmail:Pharmacy Management System}")
  private String fromName;

  @Value("${app.mail.cart-delivery.subject:New Restock Order Request}")
  private String subject;

  @Value("classpath:/templates/restock-order-email.html")
  private Resource templateResource;

  private final EmailService emailService;

  public RestockOrderEmailService(
    Map<String, EmailService> emailServiceMap,
    @Value("${app.mail.cart-delivery.sendVia}") String sendVia
  ) {
    this.emailService = emailServiceMap.get(sendVia.toLowerCase());
    if (this.emailService == null) {
      throw new IllegalStateException("No EmailService bean found for provider: " + sendVia);
    }
  }


  public void sendEmail(ShopDto shop, Map<String, List<MedicineRestockCartItemDto>> representativeItemsMap) throws IOException {
    if (representativeItemsMap == null || representativeItemsMap.isEmpty()) {
      log.warn("No representative items found to send cart delivery email for Shop ID: {}", shop.getId());
      return;
    }

    String rawTemplate = loadHtmlTemplate();

    for (Map.Entry<String, List<MedicineRestockCartItemDto>> entry : representativeItemsMap.entrySet()) {
      String recipientEmail = entry.getKey();
      List<MedicineRestockCartItemDto> items = entry.getValue();

      log.info("Preparing cart delivery email for representative: {} (Shop ID: {}, Total items: {})",
        recipientEmail, shop.getId(), items.size());

      String populatedHtml = populateTemplate(rawTemplate, recipientEmail, shop, items);

      EmailMessageDto emailDto = EmailMessageDto.builder()
        .fromEmail(fromEmail)
        .fromName(fromName)
        .toEmail(recipientEmail)
        .toName(recipientEmail)
        .subject(subject + " - " + shop.getName())
        .htmlBody(populatedHtml)
        .build();

      emailService.sendEmail(emailDto);
      log.info("Successfully sent cart delivery email to representative: {} for Shop ID: {}", recipientEmail, shop.getId());
    }
  }

  private String populateTemplate(String rawTemplate, String recipientEmail, ShopDto shop, List<MedicineRestockCartItemDto> items) {
    StringBuilder rowsBuilder = new StringBuilder();

    int count = 1;
    for (MedicineRestockCartItemDto item : items) {
      rowsBuilder.append("<tr>")
        .append("<td>").append(count++).append("</td>")
        .append("<td style=\"font-weight: 600;\">").append(item.getMedicine().getName()).append("</td>")
        .append("<td><span class=\"badge-power\">").append(item.getMedicine().getPower()).append(" mg</span></td>")
        .append("<td style=\"text-align: center;\"><span class=\"badge-qty\">").append(item.getQuantity()).append("</span></td>")
        .append("</tr>");
    }

    return rawTemplate
      .replace("{{representativeEmail}}", recipientEmail)
      .replace("{{shopName}}", shop.getName())
      .replace("{{shopAddress}}", shop.getAddress())
      .replace("{{shopArea}}", shop.getArea())
      .replace("{{shopCityDistrict}}", shop.getCity() + ", " + shop.getDistrict())
      .replace("{{totalItems}}", String.valueOf(items.size()))
      .replace("{{tableRows}}", rowsBuilder.toString());
  }

  private String loadHtmlTemplate() throws IOException {
    try (java.io.InputStream inputStream = templateResource.getInputStream()) {
      return new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);
    }
  }
}
