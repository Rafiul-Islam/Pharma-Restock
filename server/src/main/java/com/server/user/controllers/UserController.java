package com.server.user.controllers;

import com.server.user.services.UserService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.user.dtos.*;
import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import com.server.user.mappers.UserMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Null;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RequiredArgsConstructor
@RestController
@Tag(name = "User Management", description = "Endpoints for user profile and password management")
@RequestMapping("/users")
@SecurityRequirement(name = "bearerAuth")
public class UserController {
  private final UserService userService;
  private final UserMapper userMapper;

  @GetMapping
  @Operation(summary = "Get all users", description = "Retrieve list of users with optional sorting.")
  private ResponseEntity<ApiResponse<List<UserDto>>> getUsers() {
    List<User> users = userService.findAll();
    List<UserDto> userDtos = userMapper.toDtoList(users);
    return ApiResponseBuilder.success(HttpStatus.OK, "Users retrieved successfully.", userDtos);
  }

  @GetMapping("/only")
  @Operation(summary = "Get only users", description = "Retrieve list of only users with optional sorting.")
  private ResponseEntity<ApiResponse<List<UserDto>>> getOnlyUsers() {
    List<User> users = userService.findAllShopOwners();
    List<UserDto> userDtos = userMapper.toDtoList(users);
    return ApiResponseBuilder.success(HttpStatus.OK, "Users retrieved successfully.", userDtos);
  }

  @GetMapping("/{userId}")
  @Operation(summary = "Get user by ID", description = "Fetch a single user by their unique ID.")
  private ResponseEntity<ApiResponse<UserDto>> getUserById(
    @PathVariable Long userId
  ) {
    User user = userService.findById(userId);
    UserDto userDto = userMapper.toDto(user);
    return ApiResponseBuilder.success(HttpStatus.OK, "User retrieved successfully.", userDto);
  }

  @PutMapping("/{userId}")
  @Operation(summary = "Update user", description = "Update user details by ID.")
  public ResponseEntity<ApiResponse<UserDto>> updateUser(
    @PathVariable Long userId,
    @Valid @RequestBody UpdateUserRequest request
  ) {
    User updatedUser = userService.update(userId, request);
    UserDto userDto = userMapper.toDto(updatedUser);
    return ApiResponseBuilder.success(HttpStatus.OK, "User updated successfully.", userDto);
  }

  @PutMapping("/{userId}/verify")
  @Operation(summary = "Verify user", description = "Update verification status by ID.")
  public ResponseEntity<ApiResponse<Null>> updateUserVerificationStatus(
          @PathVariable Long userId
  ) {
    userService.updateUserVerificationStatus(userId);
    return ApiResponseBuilder.success(HttpStatus.OK, "User Status updated successfully.", null);
  }

  @DeleteMapping("/{userId}")
  @Operation(summary = "Update user", description = "Delete user details by ID.")
  public ResponseEntity<ApiResponse<Null>> deletedUser(
    @PathVariable Long userId
  ) {
    userService.delete(userId);
    return ApiResponseBuilder.success(HttpStatus.OK, "User updated successfully.", null);
  }

  @GetMapping("/{userId}/roles")
  @Operation(summary = "Get user roles by ID", description = "Fetch a single user roles by their unique ID.")
  private ResponseEntity<ApiResponse<Set<RoleDto>>> getUserRolesById(
    @PathVariable Long userId
  ) {
    Set<Role> userRoles = userService.getUserRoles(userId);
    Set<RoleDto> roleDtos = userMapper.toRoleDtoList(userRoles);
    return ApiResponseBuilder.success(HttpStatus.OK, "User retrieved successfully.", roleDtos);
  }

  @GetMapping("/{userId}/permissions")
  @Operation(summary = "Get user permissions by ID", description = "Fetch a single user permissions by their unique ID.")
  private ResponseEntity<ApiResponse<Set<PermissionDto>>> getUserPermissionsById(
    @PathVariable Long userId
  ) {
    Set<Permission> userPermissions = userService.getUserPermissions(userId);
    Set<PermissionDto> permissions = userMapper.toPermissionDtoList(userPermissions);
    return ApiResponseBuilder.success(HttpStatus.OK, "User retrieved successfully.", permissions);
  }

  @PostMapping("/change-password")
  @Operation(summary = "Change user password", description = "Allows a user to change their password by providing the current password and new password")
  public ResponseEntity<ApiResponse<Void>> changePassword(
    @Valid @RequestBody ChangePasswordRequest request
  ) {
    userService.changePassword(request);
    return ApiResponseBuilder.success(HttpStatus.OK, "Password changed successfully.", null);
  }

  @PutMapping("/{userId}/roles")
  @Operation(summary = "Update user roles", description = "Update user roles")
  private ResponseEntity<ApiResponse<UserDto>> updateUserRoles(
    @PathVariable Long userId,
    @Valid @RequestBody UpdateUserRolesRequest request,
    @RequestHeader("Authorization") String authHeader
  ) {
    User updatedUser = userService.updateRoles(userId, request);
    UserDto userDto = userMapper.toDto(updatedUser);
    return ApiResponseBuilder.success(HttpStatus.OK, "User roles updated successfully.", userDto);
  }

  @PutMapping("/{userId}/permissions")
  @Operation(summary = "Update user permissions", description = "Update user permissions.")
  private ResponseEntity<ApiResponse<UserDto>> updateUserPermissions(
    @PathVariable Long userId,
    @Valid @RequestBody UpdateUserPermissionsRequest request,
    @RequestHeader("Authorization") String authHeader
  ) {
    User updatedUser = userService.updatePermissions(userId, request, authHeader);
    UserDto userDto = userMapper.toDto(updatedUser);
    return ApiResponseBuilder.success(HttpStatus.OK, "User permissions updated successfully.", userDto);
  }
}