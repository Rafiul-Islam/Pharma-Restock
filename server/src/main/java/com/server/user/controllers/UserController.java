package com.server.user.controllers;

import com.server.auth.services.UserService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.user.dtos.ChangePasswordRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@Tag(name = "User Management", description = "Endpoints for user profile and password management")
@RequestMapping("/users")
@SecurityRequirement(name = "bearerAuth")
public class UserController {
  private final UserService userService;

  @PostMapping("{userId}/change-password")
  @Operation(summary = "Change user password", description = "Allows a user to change their password by providing the current password and new password")
  public ResponseEntity<ApiResponse<Void>> changePassword(
    @PathVariable Long userId,
    @Valid @RequestBody ChangePasswordRequest request
  ) {
    userService.changePassword(userId, request);
    return ApiResponseBuilder.success(HttpStatus.OK, "Password changed successfully", null);
  }
}