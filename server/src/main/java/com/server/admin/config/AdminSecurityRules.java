package com.server.admin.config;


import com.server.common.configs.SecurityRules;
import com.server.user.enums.Role;
import org.springframework.http.HttpMethod;
import org.springframework.security.authorization.AuthorityAuthorizationManager;
import org.springframework.security.authorization.AuthorizationManagers;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AuthorizeHttpRequestsConfigurer;
import org.springframework.stereotype.Component;

@Component
public class AdminSecurityRules implements SecurityRules {
  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.POST, "/system/member").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasRole(Role.SUPER_ADMIN.name())
        )
      )
      .requestMatchers("/system/member/**").authenticated()
      .requestMatchers(HttpMethod.GET, "/system/dashboard").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(Role.SUPER_ADMIN.name(), Role.ADMIN.name())
        )
      );
  }
}
