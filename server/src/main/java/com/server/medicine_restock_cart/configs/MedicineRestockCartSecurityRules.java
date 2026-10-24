package com.server.medicine_restock_cart.configs;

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
public class MedicineRestockCartSecurityRules implements SecurityRules {
  private static final String[] CAN_READ_ALL_CART_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_SALESPERSON_MANAGER.name(), Role.SHOP_SALESPERSON.name()};
  private static final String[] CAN_READ_SINGLE_CART_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_SALESPERSON_MANAGER.name(), Role.SHOP_SALESPERSON.name()};
  private static final String[] CAN_CREATE_ALL_CART_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name(), Role.SHOP_OWNER.name(), Role.SHOP_SALESPERSON_MANAGER.name(), Role.SHOP_SALESPERSON.name()};

  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.GET, "/medicine-restock-carts").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_ALL_CART_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_ORDER_READ_ALL.name())
        )
      )
      .requestMatchers(HttpMethod.GET, "/medicine-restock-carts/*").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SINGLE_CART_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_ORDER_READ_SINGLE.name())
        )
      )
      .requestMatchers(HttpMethod.POST, "/medicine-restock-carts").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_CREATE_ALL_CART_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_ORDER_CREATE.name())
        )
      )
      .requestMatchers(HttpMethod.POST, "/medicine-restock-carts/*/medicine").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_CREATE_ALL_CART_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.SHOP_ORDER_CREATE.name())
        )
      )
      .requestMatchers("/medicine-restock-carts/**").authenticated();
  }
}
