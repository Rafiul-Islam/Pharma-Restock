package com.server.user.controllers;

import com.server.auth.services.UserService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.user.dtos.ChangePasswordRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@Tag(name = "Users", description = "All user related endpoints")
@RequestMapping("/users")
public class UserController {
  private final UserService userService;

  @PostMapping("{userId}/change-password")
  @Operation(summary = "Change password")
  public ResponseEntity<ApiResponse<Void>> changePassword(
    @PathVariable Long userId,
    @Valid @RequestBody ChangePasswordRequest request
  ) {
    userService.changePassword(userId, request);
    return ApiResponseBuilder.success(HttpStatus.OK, "Password changed successfully", null);
  }
}