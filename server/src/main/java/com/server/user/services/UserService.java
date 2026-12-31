package com.server.user.services;

import com.server.auth.exceptions.AuthenticationException;
import com.server.auth.services.AuthService;
import com.server.common.enums.ApiMessage;
import com.server.user.dtos.ChangePasswordRequest;
import com.server.user.dtos.UpdateUserPermissionsRequest;
import com.server.user.dtos.UpdateUserRequest;
import com.server.user.dtos.UpdateUserRolesRequest;
import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import com.server.user.exceptions.UserNotFoundException;
import com.server.user.mappers.UserMapper;
import com.server.user.repositories.PermissionRepository;
import com.server.user.repositories.RoleRepository;
import com.server.user.repositories.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
public class UserService {
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final PermissionRepository permissionRepository;
  private final AuthService authService;
  private final PasswordEncoder passwordEncoder;
  private final UserMapper userMapper;

  public UserService(
    UserRepository userRepository,
    RoleRepository roleRepository,
    PermissionRepository permissionRepository,
    @Lazy AuthService authService,
    PasswordEncoder passwordEncoder,
    UserMapper userMapper) {
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
    this.permissionRepository = permissionRepository;
    this.authService = authService;
    this.passwordEncoder = passwordEncoder;
    this.userMapper = userMapper;
  }

  public List<User> findAll() {
    log.info("Fetching all users with roles and permissions");
    List<User> users = userRepository.findAllWithRolesAndPermissions();
    log.info("Successfully retrieved {} users", users.size());
    return users;
  }

  public List<User> findAllShopOwners() {
    log.info("Fetching users with shop roles");
    Set<Role> roles = Set.of(
        com.server.user.enums.Role.SHOP_OWNER
      ).stream()
      .map(this::getRoleByName)
      .collect(Collectors.toSet());
    List<User> users = userRepository.findUsersByRoles(roles);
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

    if (currentUser.getId().equals(userId) && currentUser.hasPermission(getPermissionByName(requiredPermission))) {
      log.debug("User {} is accessing their own profile and has permission", userId);
      return userRepository.findById(userId)
        .orElseThrow(() -> {
          log.warn("User not found with ID: {} despite valid ownership check", userId);
          return new UserNotFoundException("User not found");
        });

    } else if (!currentUser.getId().equals(userId) && currentUser.hasPermission(getPermissionByName(requiredPermission))) {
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

  public void updateUserVerificationStatus(Long userId){
    log.info("Update request initiated for user ID: {}", userId);
    User targetUser = userRepository.findById(userId)
            .orElseThrow(() -> {
              log.warn("User update failed: User not found with ID: {}", userId);
              return new UserNotFoundException("User not found");
            });
    if (targetUser.getIsVerified().equals(true)) {
      targetUser.setIsVerified(false);
    } else if (targetUser.getIsVerified().equals(false)) {
      targetUser.setIsVerified(true);
    }
    userRepository.save(targetUser);
  }

  public User update(Long userId, UpdateUserRequest request) {
    log.info("Update request initiated for user ID: {}", userId);

    User currentUser = authService.getCurrentUser();
    log.debug("Current authenticated user ID: {} attempting to update target user ID: {}", currentUser.getId(), userId);

    if (!currentUser.getId().equals(userId)) {
      log.warn("Security violation: User ID: {} attempted to update profile of user ID: {} without permission",
        currentUser.getId(), userId);
      throw new IllegalArgumentException("You are not allow to do this operation");
    }

    User targetUser = userRepository.findById(userId)
      .orElseThrow(() -> {
        log.warn("User update failed: User not found with ID: {}", userId);
        return new UserNotFoundException("User not found");
      });

    log.debug("Mapping update request fields to entity for user ID: {}", userId);
    userMapper.updateEntity(request, targetUser);

    User savedUser = userRepository.save(targetUser);
    log.info("User updated successfully for user ID: {}", userId);

    return savedUser;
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

  @Transactional
  public User updateRoles(Long userId, UpdateUserRolesRequest request) {
    User currentUser = authService.getCurrentUser();

    User existingUser = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
    validateAdminLevelAccess(existingUser, currentUser);

    Set<Role> newRoles = validateRoles(request);
    validateSuperAdminRoleAssignment(newRoles, currentUser);

    Set<Role> addedRoles = new HashSet<>(newRoles);
    addedRoles.removeAll(existingUser.getRoles());

    Set<Role> removedRoles = new HashSet<>(existingUser.getRoles());
    removedRoles.removeAll(newRoles);

    Set<Permission> permissionsToAdd = addedRoles.stream()
      .flatMap(role -> role.getPermissions().stream())
      .collect(Collectors.toSet());

    Set<Role> remainingRoles = new HashSet<>(existingUser.getRoles());
    remainingRoles.retainAll(newRoles);

    Set<Permission> remainingRolePermissions = remainingRoles.stream()
      .flatMap(role -> role.getPermissions().stream())
      .collect(Collectors.toSet());

    Set<Permission> permissionsToRemove = removedRoles.stream()
      .flatMap(role -> role.getPermissions().stream())
      .filter(p -> !remainingRolePermissions.contains(p))
      .collect(Collectors.toSet());

    existingUser.getRoles().retainAll(newRoles);
    existingUser.getRoles().addAll(newRoles);

    existingUser.getPermissions().removeAll(permissionsToRemove);
    existingUser.getPermissions().addAll(permissionsToAdd);

    return userRepository.save(existingUser);
  }

  @Transactional
  public User updatePermissions(Long userId, UpdateUserPermissionsRequest request, String authHeader) {
    User currentUser = authService.getCurrentUser();
    User existingUser = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
    validateAdminLevelAccess(existingUser, currentUser);

    Set<Permission> permissions = validatePermissions(request);
    existingUser.getPermissions().retainAll(permissions);
    existingUser.getPermissions().addAll(permissions);

    return userRepository.save(existingUser);
  }

  public Set<Role> getUserRoles(Long userId) {
    User existingUser = userRepository.findById(userId)
      .orElseThrow(() -> {
        log.warn("User not found with ID: {}", userId);
        return new UserNotFoundException();
      });
    return existingUser.getRoles();
  }

  public Set<Permission> getUserPermissions(Long userId) {
    User existingUser = userRepository.findById(userId)
      .orElseThrow(() -> {
        log.warn("User not found with ID: {}", userId);
        return new UserNotFoundException();
      });
    return existingUser.getPermissions();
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

  public Permission getPermissionByName(com.server.user.enums.Permission permission) {
    return permissionRepository.findByName(permission.name()).orElseThrow(() -> new RuntimeException(ApiMessage.USER_ROLE_NOT_FOUND_MESSAGE.getMessage()));
  }

  public void delete(Long userId) {
    User currentUser = authService.getCurrentUser();
    User existingUser = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));
    validateAdminLevelAccess(existingUser, currentUser);

    userRepository.deleteById(userId);
  }

  private Set<Permission> validatePermissions(UpdateUserPermissionsRequest request) {
    Set<Permission> permissions = new HashSet<>();
    List<String> invalidPermissions = new ArrayList<>();
    for (String permissionName : request.getPermissions()) {
      try {
        permissions.add(getPermissionByName(com.server.user.enums.Permission.valueOf(permissionName)));
      } catch (IllegalArgumentException e) {
        invalidPermissions.add(permissionName);
      }
    }
    if (!invalidPermissions.isEmpty()) {
      throw new IllegalArgumentException("Invalid permission(s): " + String.join(", ", invalidPermissions));
    }
    return permissions;
  }

  private Set<Role> validateRoles(UpdateUserRolesRequest request) {
    Set<Role> roles = new HashSet<>();
    List<String> invalidRoles = new ArrayList<>();
    for (String roleName : request.getRoles()) {
      try {
        roles.add(getRoleByName(com.server.user.enums.Role.valueOf(roleName)));
      } catch (IllegalArgumentException e) {
        invalidRoles.add(roleName);
      }
    }
    if (!invalidRoles.isEmpty()) {
      throw new IllegalArgumentException("Invalid role(s): " + String.join(", ", invalidRoles));
    }
    return roles;
  }

  private void validateAdminLevelAccess(User existingUser, User currentUser) {
    var superAdminRole = getRoleByName(com.server.user.enums.Role.SUPER_ADMIN);
    if (existingUser.hasRole(superAdminRole) && !currentUser.hasRole(superAdminRole)) {
      throw new AuthenticationException("Only a super admin can update another super admin's roles");
    }
  }

  private void validateSuperAdminRoleAssignment(Set<Role> newRoles, User currentUser) {
    var superAdminRole = getRoleByName(com.server.user.enums.Role.SUPER_ADMIN);
    if (newRoles.contains(superAdminRole) && !currentUser.hasRole(superAdminRole)) {
      throw new AuthenticationException("Only a super admin can assign the super admin role");
    }
  }
}
