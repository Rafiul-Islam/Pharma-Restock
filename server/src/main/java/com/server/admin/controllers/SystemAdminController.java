package com.server.admin.controllers;

import com.server.admin.dtos.AdminDashboardDto;
import com.server.admin.dtos.SystemEmployeeRegistrationRequest;
import com.server.admin.services.SystemAdminService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.common.enums.ApiMessage;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
@Tag(name = "System Administration", description = "Endpoints for system-level administrative operations")
@RequestMapping("/system")
@SecurityRequirement(name = "bearerAuth")
public class SystemAdminController {
  private final SystemAdminService systemAdminService;

  @PostMapping("/member")
  @Operation(summary = "Add system member", description = "Registers a new system employee and sends verification email")
  public ResponseEntity<ApiResponse<Object>> addSystemMember(
    @Valid @RequestBody SystemEmployeeRegistrationRequest request
  ) {
    systemAdminService.addSystemMember(request);
    return ApiResponseBuilder.success(HttpStatus.CREATED, ApiMessage.AUTH_SIGNUP_EMAIL_SEND_SUCCESS.getMessage(), null);
  }

  @GetMapping("/dashboard")
  @Operation(summary = "Get admin dashboard", description = "Retrieves aggregated statistics for the admin dashboard")
  public ResponseEntity<ApiResponse<AdminDashboardDto>> getDashboard() {
    AdminDashboardDto dashboard = systemAdminService.getDashboard();
    return ApiResponseBuilder.success(HttpStatus.OK, "Dashboard data retrieved successfully.", dashboard);
  }
}
