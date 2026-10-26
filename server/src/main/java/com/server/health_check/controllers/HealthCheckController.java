package com.server.health_check.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.common.enums.ApiMessage;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@Slf4j
@RestController
@RequestMapping("/health-check")
@Tag(name = "Health Check", description = "Endpoint for monitoring API health status")
public class HealthCheckController {
  @GetMapping
  @Operation(summary = "Health check", description = "Returns the current health status of the API")
  public ResponseEntity<ApiResponse<Object>> healthCheck() {
    log.info("Health check successful");
    return ApiResponseBuilder.success(HttpStatus.OK, ApiMessage.HEALTH_CHECK_SUCCESS_MESSAGE.getMessage(), null);
  }
}
