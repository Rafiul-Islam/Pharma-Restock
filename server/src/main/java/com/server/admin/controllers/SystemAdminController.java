package com.server.admin.controllers;

import com.server.admin.dtos.SystemEmployeeRegistrationRequest;
import com.server.admin.services.SystemAdminService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.common.enums.ApiMessage;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
@RequestMapping("/system")
public class SystemAdminController {
  private final SystemAdminService systemAdminService;

  @PostMapping("/member")
  public ResponseEntity<ApiResponse<Object>> addSystemMember(
    @Valid @RequestBody SystemEmployeeRegistrationRequest request
  ) {
    systemAdminService.addSystemMember(request);
    return ApiResponseBuilder.success(HttpStatus.CREATED, ApiMessage.AUTH_SIGNUP_EMAIL_SEND_SUCCESS.getMessage(), null);
  }
}
