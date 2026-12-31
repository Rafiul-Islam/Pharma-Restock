package com.server.user.config;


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
public class UserSecurityRules implements SecurityRules {

  private static final String[] CAN_READ_ALL_USER_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_READ_SINGLE_USER_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_DELETE_USER_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_SET_ROLE_AND_PERMISSION_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_UPDATE_ROLE_ROLES = {Role.ADMIN.name(), Role.SUPER_ADMIN.name()};
  private static final String[] CAN_UPDATE_PERMISSION_ROLES = {Role.ADMIN.name(), Role.SUPER_ADMIN.name()};

  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.GET, "/users").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_ALL_USER_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_ALL.name())
        )
      )
      .requestMatchers(HttpMethod.GET, "/users/only").access(
          AuthorizationManagers.allOf(
            AuthorityAuthorizationManager.hasAnyRole(CAN_READ_ALL_USER_ROLES),
            AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_ALL.name())
          )
      )
      .requestMatchers(HttpMethod.GET, "/users/*/verify").access(
          AuthorizationManagers.allOf(
            AuthorityAuthorizationManager.hasAnyRole(CAN_READ_ALL_USER_ROLES),
            AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_ALL.name())
          )
      )
      .requestMatchers(HttpMethod.GET, "/users/*/roles").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_SET_ROLE_AND_PERMISSION_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_SINGLE_OWN.name()),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_SINGLE_OTHER.name())
        )
      )
      .requestMatchers(HttpMethod.GET, "/users/*/permissions").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_SET_ROLE_AND_PERMISSION_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_SINGLE_OWN.name()),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_SINGLE_OTHER.name())
        )
      )
      .requestMatchers(HttpMethod.GET, "/users/*").access(
        AuthorizationManagers.anyOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_READ_SINGLE_USER_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_SINGLE_OWN.name()),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_READ_SINGLE_OTHER.name())
        )
      )
      .requestMatchers(HttpMethod.DELETE, "/users/*").access(
        AuthorizationManagers.anyOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_DELETE_USER_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_DELETE.name())
        )
      )
      .requestMatchers(HttpMethod.PUT, "/users/*/verify").access(
        AuthorizationManagers.anyOf(
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_UPDATE.name())
        )
      )
      .requestMatchers(HttpMethod.PUT, "/users/*/revoke-verify").access(
        AuthorizationManagers.anyOf(
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_UPDATE.name())
        )
      )
      .requestMatchers(HttpMethod.PUT, "/users/*").access(
        AuthorizationManagers.anyOf(
          AuthorityAuthorizationManager.hasAuthority(Permission.USER_UPDATE.name())
        )
      )
      .requestMatchers(HttpMethod.PUT, "/users/*/roles").hasAnyRole(CAN_UPDATE_ROLE_ROLES)
      .requestMatchers(HttpMethod.PUT, "/users/*/permissions").hasAnyRole(CAN_UPDATE_PERMISSION_ROLES)
      .requestMatchers("/users/**").authenticated();
  }
}
