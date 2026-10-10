package com.server.user.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.user.dtos.RegisterUserRequest;
import com.server.user.mappers.UserMapper;
import com.server.user.services.UserServices;
import io.swagger.v3.oas.annotations.tags.Tag;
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
@Tag(name = "Users", description = "All user related endpoints")
@RequestMapping("/users")
public class UserController {

  private final UserServices userServices;
  private final UserMapper userMapper;

  @PostMapping("/registration")
  public ResponseEntity<ApiResponse<Object>> registerUser (
    @Valid @RequestBody RegisterUserRequest request
    ) {
    userServices.registerUser(request);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "User Registration successful", null);
  }

}