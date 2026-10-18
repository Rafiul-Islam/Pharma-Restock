package com.server.auth.config;


import com.server.common.configs.SecurityRules;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AuthorizeHttpRequestsConfigurer;
import org.springframework.stereotype.Component;

@Component
public class AuthSecurityRules implements SecurityRules {
  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.POST, "/auth/registration").permitAll()
      .requestMatchers(HttpMethod.POST, "/auth/login-with-email-verification-token").permitAll()
      .requestMatchers(HttpMethod.POST, "/auth/login").permitAll()
      .requestMatchers(HttpMethod.POST, "/auth/refresh").permitAll()
      .requestMatchers(HttpMethod.POST, "/auth/forgot-password").permitAll()
      .requestMatchers(HttpMethod.POST, "/auth/reset-password").permitAll()
      .requestMatchers(HttpMethod.DELETE, "/auth/**").authenticated();
  }
}
