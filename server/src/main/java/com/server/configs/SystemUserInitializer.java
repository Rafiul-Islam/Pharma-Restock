package com.server.configs;

import com.server.admin.dtos.SystemEmployeeRegistrationRequest;
import com.server.admin.services.SystemAdminService;
import com.server.auth.services.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Slf4j
@Configuration
public class SystemUserInitializer {

  @Value("${app.mail.system-member.super-admin.email}")
  private String superAdminEmail;

  @Value("${app.mail.system-member.super-admin.password}")
  private String superAdminPassword;

  @Value("${app.mail.system-member.admin.email}")
  private String adminEmail;

  @Value("${app.mail.system-member.admin.password}")
  private String adminPassword;

  @Bean
  CommandLineRunner initializeSystemUsers(SystemAdminService systemAdminService, UserService userService) {
    return args -> {
      if (userService.getUserByEmail(superAdminEmail).isEmpty()) {
        SystemEmployeeRegistrationRequest superAdminRequest = new SystemEmployeeRegistrationRequest();
        superAdminRequest.setName("Super Admin");
        superAdminRequest.setEmail(superAdminEmail);
        superAdminRequest.setPassword(superAdminPassword);
        superAdminRequest.setRole("SUPER_ADMIN");

        try {
          systemAdminService.addInitialSystemMember(superAdminRequest);
          log.info("Default Super Admin created successfully during startup for email: {}", superAdminEmail);
        } catch (Exception e) {
          log.error("Failed to create default Super Admin: {}", e.getMessage(), e);
        }
      }

      if (userService.getUserByEmail(adminEmail).isEmpty()) {
        SystemEmployeeRegistrationRequest adminRequest = new SystemEmployeeRegistrationRequest();
        adminRequest.setName("Admin");
        adminRequest.setEmail(adminEmail);
        adminRequest.setPassword(adminPassword);
        adminRequest.setRole("ADMIN");

        try {
          systemAdminService.addInitialSystemMember(adminRequest);
          log.info("Default Admin created successfully during startup for email: {}", adminEmail);
        } catch (Exception e) {
          log.error("Failed to create default Admin: {}", e.getMessage(), e);
        }
      }
    };
  }
}