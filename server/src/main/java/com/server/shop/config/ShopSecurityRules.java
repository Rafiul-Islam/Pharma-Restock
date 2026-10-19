package com.server.shop.config;

import com.server.common.configs.SecurityRules;
import com.server.user.enums.Permission;
import com.server.user.enums.Role;
import org.springframework.http.HttpMethod;
import org.springframework.security.authorization.AuthorityAuthorizationManager;
import org.springframework.security.authorization.AuthorizationManagers;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AuthorizeHttpRequestsConfigurer;
import org.springframework.stereotype.Component;

@Component
public class ShopSecurityRules implements SecurityRules {
  private static final String[] CAN_CREATE_ROLES = {Role.SUPER_ADMIN.name(), Role.SHOP_OWNER.name()};

  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.POST, "/shops").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_CREATE_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_CREATE.name())
        )
      )
      .requestMatchers("/shops/**").authenticated();
  }
}
