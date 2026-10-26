package com.server.user.controllers;

import com.server.auth.services.UserService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.user.dtos.ChangePasswordRequest;
import com.server.user.dtos.UserDto;
import com.server.user.entities.User;
import com.server.user.mappers.UserMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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

  @GetMapping("/{userId}")
  @Operation(summary = "Get user by ID", description = "Fetch a single user by their unique ID.")
  private ResponseEntity<ApiResponse<UserDto>> getUserById(
    @PathVariable Long userId
  ) {
    User user = userService.findById(userId);
    UserDto userDto = userMapper.toDto(user);
    return ApiResponseBuilder.success(HttpStatus.OK, "User retrieved successfully.", userDto);
  }

  @PostMapping("/change-password")
  @Operation(summary = "Change user password", description = "Allows a user to change their password by providing the current password and new password")
  public ResponseEntity<ApiResponse<Void>> changePassword(
    @Valid @RequestBody ChangePasswordRequest request
  ) {
    userService.changePassword(request);
    return ApiResponseBuilder.success(HttpStatus.OK, "Password changed successfully.", null);
  }
}