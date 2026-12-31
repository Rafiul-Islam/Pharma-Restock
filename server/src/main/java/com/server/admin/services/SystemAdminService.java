package com.server.admin.services;

import com.server.admin.dtos.SystemEmployeeRegistrationRequest;
import com.server.auth.exceptions.AuthorizationException;
import com.server.auth.services.AuthService;
import com.server.auth.services.SignupEmailService;
import com.server.user.services.UserService;
import com.server.common.enums.ApiMessage;
import com.server.user.entities.User;
import com.server.user.enums.Role;
import com.server.user.mappers.UserMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Slf4j
@RequiredArgsConstructor
@Service
public class SystemAdminService {
  private final UserService userService;
  private final UserMapper userMapper;
  private final PasswordEncoder passwordEncoder;
  private final SignupEmailService signupEmailService;
  private final AuthService authService;

  public void addSystemMember(SystemEmployeeRegistrationRequest request) {
    String email = request.getEmail();
    userService.getUserByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.AUTH_USER_EMAIL_DUPLICATION_MESSAGE.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    Role role = null;
    try {
       role = Role.valueOf(request.getRole());
    }
    catch (Exception e) {
      throw new IllegalArgumentException("Invalid Role");
    }

    User currentUser = authService.getCurrentUser();
    if (role == Role.SUPER_ADMIN && !currentUser.hasRole(userService.getRoleByName(Role.SUPER_ADMIN))) {
      throw new AuthorizationException("Only a super admin can create another super admin");
    }

    var roleEntity = userService.getRoleByName(role);
    var rolePermissions = roleEntity.getPermissions();
    user.addRole(roleEntity);
    user.addPermissions(rolePermissions);
    user.setAddedBy(authService.getCurrentUserId());

    try {
      signupEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }

    userService.createUser(user);
  }

  @Transactional
  public void addInitialSystemMember(SystemEmployeeRegistrationRequest request) {
    String email = request.getEmail();
    userService.getUserByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.AUTH_USER_EMAIL_DUPLICATION_MESSAGE.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    Role role = null;
    try {
      role = Role.valueOf(request.getRole());
    }
    catch (Exception e) {
      throw new IllegalArgumentException("Invalid Role");
    }
    var roleEntity = userService.getRoleByName(role);
    var rolePermissions = roleEntity.getPermissions();
    user.addRole(roleEntity);
    user.addPermissions(rolePermissions);
    user.setAddedBy(1L);
    user.setIsVerified(true);

    userService.createUser(user);
  }
}
