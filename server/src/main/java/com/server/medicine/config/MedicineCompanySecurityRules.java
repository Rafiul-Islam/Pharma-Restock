package com.server.medicine.config;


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
public class MedicineCompanySecurityRules implements SecurityRules {

  private static final String[] CAN_CREATE_MEDICINE_COMPANY_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_UPDATE_MEDICINE_COMPANY_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};
  private static final String[] CAN_DELETE_MEDICINE_COMPANY_ROLES = {Role.SUPER_ADMIN.name(), Role.ADMIN.name()};

  @Override
  public void configure(AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry registry) {
    registry
      .requestMatchers(HttpMethod.POST, "/medicines/companies").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_CREATE_MEDICINE_COMPANY_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.MEDICINE_COMPANY_CREATE.name())
        )
      )
      .requestMatchers(HttpMethod.PUT, "/medicines/companies").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_UPDATE_MEDICINE_COMPANY_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.MEDICINE_COMPANY_UPDATE.name())
        )
      )
      .requestMatchers(HttpMethod.DELETE, "/medicines/companies").access(
        AuthorizationManagers.allOf(
          AuthorityAuthorizationManager.hasAnyRole(CAN_DELETE_MEDICINE_COMPANY_ROLES),
          AuthorityAuthorizationManager.hasAuthority(Permission.MEDICINE_COMPANY_DELETE.name())
        )
      )
      .requestMatchers("/medicines/companies/**").authenticated();
  }
}
