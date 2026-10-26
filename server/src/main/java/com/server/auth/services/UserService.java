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
import org.apache.coyote.BadRequestException;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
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


  public List<User> findAll() {
    log.info("Fetching all users with roles and permissions");
    List<User> users = userRepository.findAllWithRolesAndPermissions();
    log.info("Successfully retrieved {} users", users.size());
    return users;
  }

  public User findById(long userId) {
    log.info("Attempting to fetch user by ID: {}", userId);
    User currentUser = authService.getCurrentUser();
    log.debug("Current user ID: {} is attempting to access user ID: {}", currentUser.getId(), userId);

    com.server.user.enums.Permission requiredPermission = currentUser.getId() == userId
      ? com.server.user.enums.Permission.USER_READ_SINGLE_OWN
      : com.server.user.enums.Permission.USER_READ_SINGLE_OTHER;
    log.debug("Determined required permission: {}", requiredPermission);

    if (currentUser.getId().equals(userId) && currentUser.hasPermission(getPermissionsByName(requiredPermission))) {
      log.debug("User {} is accessing their own profile and has permission", userId);
      return userRepository.findById(userId)
        .orElseThrow(() -> {
          log.warn("User not found with ID: {} despite valid ownership check", userId);
          return new UserNotFoundException("User not found");
        });

    } else if (!currentUser.getId().equals(userId) && currentUser.hasPermission(getPermissionsByName(requiredPermission))) {
      log.debug("User {} is accessing another user's profile ({}) and has permission", currentUser.getId(), userId);

      return userRepository.findById(userId)
        .orElseThrow(() -> {
          log.warn("User not found with ID: {} despite valid permission check", userId);
          return new UserNotFoundException("User not found");
        });

    } else {
      log.warn("Access denied or invalid user ID request. Current user ID: {}, Target user ID: {}, Required permission: {}",
        currentUser.getId(), userId, requiredPermission);
      throw new IllegalArgumentException("Invalid user id");
    }
  }

  public void createUser(User user) {
    userRepository.save(user);
  }

  public void changePassword(ChangePasswordRequest request) {
    User currentUser = authService.getCurrentUser();
    if (!passwordEncoder.matches(request.getOldPassword(), currentUser.getPassword())) {
      log.info("Old password from user and old password in db are not same");
      throw new IllegalArgumentException("Old password is incorrect");
    }
    currentUser.setPassword(passwordEncoder.encode(request.getNewPassword()));
    log.info("Password changed for user ID: {}", currentUser.getId());

    userRepository.save(currentUser);
    log.info("User with Id {} changed password successfully", currentUser.getId());
  }

  public Optional<User> getUserById(Long userId) {
    return userRepository.findById(userId);
  }

  public Optional<User> getUserByEmail(String email) {
    return userRepository.findByEmail(email);
  }

  public Role getRoleByName(com.server.user.enums.Role role) {
    return roleRepository.findByName(role.name()).orElseThrow(() -> new RuntimeException(ApiMessage.USER_ROLE_NOT_FOUND_MESSAGE.getMessage()));
  }

  public Permission getPermissionsByName(com.server.user.enums.Permission permission) {
    return permissionRepository.findByName(permission.name()).orElseThrow(() -> new RuntimeException(ApiMessage.USER_ROLE_NOT_FOUND_MESSAGE.getMessage()));
  }
}
