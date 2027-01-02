package com.server.configs;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import sendinblue.ApiClient;
import sendinblue.auth.ApiKeyAuth;

@Configuration
public class BrevoConfig {

  @Value("${app.mail.brevo-api-key}")
  private String apiKey;

  @Bean
  public ApiClient brevoApiClient() {
    ApiClient apiClient = new ApiClient();

    ApiKeyAuth apiKeyAuth =
      (ApiKeyAuth) apiClient.getAuthentication("api-key");

    apiKeyAuth.setApiKey(apiKey);

    return apiClient;
  }
}
