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
  private static final String[] SYSTEM_MEMBER_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_CREATE_SHOP_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name()};
  private static final String[] CAN_DELETE_SHOP_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name()};
  private static final String[] CAN_CREATE_SHOP_EMPLOYEE_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_MANAGER.name()};
  private static final String[] CAN_DELETE_SHOP_EMPLOYEE_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_MANAGER.name()};
  private static final String[] CAN_READ_SHOP_EMPLOYEE_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_MANAGER.name()};
  private static final String[] CAN_READ_SHOP_REPRESENTATIVE_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_MANAGER.name()};

  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.POST, "/shops").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_CREATE_SHOP_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_CREATE.name())
        )
      )
      .requestMatchers(HttpMethod.POST, "/shops/system").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(SYSTEM_MEMBER_ROLES)
        )
      )
      .requestMatchers(HttpMethod.DELETE, "/shops/*").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_DELETE_SHOP_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_DELETE.name())
        )
      )
      .requestMatchers(HttpMethod.POST, "/shops/*/employee").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_CREATE_SHOP_EMPLOYEE_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_EMPLOYEE_CREATE.name())
        )
      )
      .requestMatchers(HttpMethod.DELETE, "/shops/*/employee/*").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_DELETE_SHOP_EMPLOYEE_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_EMPLOYEE_DELETE.name())
        )
      )
      .requestMatchers(HttpMethod.GET, "/shops/*/employees").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SHOP_EMPLOYEE_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_EMPLOYEE_READ_ALL.name())
        )
      )
      .requestMatchers(HttpMethod.GET, "/shops/*/representatives").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SHOP_REPRESENTATIVE_ROLES)
        )
      )
      .requestMatchers(HttpMethod.GET, "/shops/*/carts/*/medicine-companies").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SHOP_REPRESENTATIVE_ROLES)
        )
      )
      .requestMatchers(HttpMethod.POST, "/shops/*/medicine-companies/*/representative").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SHOP_REPRESENTATIVE_ROLES)
        )
      )
      .requestMatchers(HttpMethod.POST, "/shops/*/carts/*/representatives").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SHOP_REPRESENTATIVE_ROLES)
        )
      )
      .requestMatchers("/shops/**").authenticated();
  }
}
