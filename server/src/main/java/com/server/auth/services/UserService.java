package com.server.auth.services;

import com.server.common.enums.ApiMessage;
import com.server.auth.exceptions.AuthorizationException;
import com.server.user.dtos.ChangePasswordRequest;
import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import com.server.user.exceptions.UserNotFoundException;
import com.server.user.repositories.PermissionRepository;
import com.server.user.repositories.RoleRepository;
import com.server.user.repositories.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;


@Slf4j
@Service
public class UserService {
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final PermissionRepository permissionRepository;
  private final AuthService authService;
  private final PasswordEncoder passwordEncoder;

  public UserService(
    UserRepository userRepository,
    RoleRepository roleRepository,
    PermissionRepository permissionRepository,
    @Lazy AuthService authService,
    PasswordEncoder passwordEncoder
  ) {
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
    this.permissionRepository = permissionRepository;
    this.authService = authService;
    this.passwordEncoder = passwordEncoder;
  }

  public Role getRoleByName(com.server.user.enums.Role role) {
    return roleRepository.findByName(role.name()).orElseThrow(() -> new RuntimeException(ApiMessage.USER_ROLE_NOT_FOUND_MESSAGE.getMessage()));
  }

  public Permission getPermissionsByName(com.server.user.enums.Permission permission) {
    return permissionRepository.findByName(permission.name()).orElseThrow(() -> new RuntimeException(ApiMessage.USER_ROLE_NOT_FOUND_MESSAGE.getMessage()));
  }

  public Optional<User> getUserByEmail(String email) {
    return userRepository.findByEmail(email);
  }

  public void save(User user) {
    userRepository.save(user);
  }

  public Optional<User> getUserById(Long userId) {
    return userRepository.findById(userId);
  }

  public void changePassword(Long targetUserId, ChangePasswordRequest request) {
    validateAuthorization(targetUserId);
    User existingUser = userRepository.findById(targetUserId).orElseThrow(UserNotFoundException::new);
    if (!passwordEncoder.matches(request.getOldPassword(), existingUser.getPassword())) {
      log.info("Old password from user and old password in db are not same");
      throw new IllegalArgumentException("Old password is incorrect");
    }
    existingUser.setPassword(passwordEncoder.encode(request.getNewPassword()));
    log.info("Password changed for user ID: {}", targetUserId);

    userRepository.save(existingUser);
    log.info("User with Id {} changed password successfully", targetUserId);
  }

  private void validateAuthorization(Long targetUserId) {
    Long currentUserId = authService.getCurrentUserId();
    log.info("Get loggedIn user id: {}", currentUserId);
    if (!currentUserId.equals(targetUserId)) {
      log.info("loggedIn user id {} and target user id {} are not same", currentUserId, targetUserId);
      throw new AuthorizationException("You are not authorized to perform this action");
    }
    log.info("User {} is authorized to perform this action", currentUserId);
  }
}
