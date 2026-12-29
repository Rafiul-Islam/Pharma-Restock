package com.server.auth.controllers;

import com.server.auth.dtos.*;
import com.server.auth.mappers.AuthMapper;
import com.server.auth.services.AuthService;
import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.common.enums.ApiMessage;
import com.server.common.services.CookieService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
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
@Tag(name = "Authentication", description = "Endpoints for user authentication, registration, and password management")
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;
    private final AuthMapper authMapper;
    private final CookieService cookieService;

    @PostMapping("/registration")
    @Operation(summary = "Register a new user", description = "Creates a new user account and sends a verification email")
    public ResponseEntity<ApiResponse<Object>> registerUser(
            @Valid @RequestBody UserRegistrationRequest request
    ) {
        authService.registerUser(request);
        return ApiResponseBuilder.success(HttpStatus.CREATED, ApiMessage.AUTH_SIGNUP_EMAIL_SEND_SUCCESS.getMessage(), null);
    }

    @PostMapping("/login-with-email-verification-token")
    @Operation(summary = "Login with email verification token", description = "Authenticates a user using the token sent to their email after registration")
    public ResponseEntity<ApiResponse<LoginResponse>> loginWithEmailVerificationToken(
            HttpServletResponse httpServletResponse,
            @Valid @RequestBody LoginWithEmailVerificationTokenRequest request
    ) {
        LoginServiceResponse response = authService.loginWithUserVerificationToken(request);
        LoginResponse loginResponse = authMapper.toLoginDto(response, new LoginResponse());
        cookieService.setAuthCookie(httpServletResponse, response);
        return ApiResponseBuilder.success(HttpStatus.OK, ApiMessage.AUTH_USER_VERIFICATION_SUCCESS_MESSAGE.getMessage(), loginResponse);
    }

    @PostMapping("/login")
    @Operation(summary = "User login", description = "Authenticates a user with email and password credentials")
    public ResponseEntity<ApiResponse<LoginResponse>> login(
            HttpServletResponse httpServletResponse,
            @Valid @RequestBody LoginRequest request
    ) {
        LoginServiceResponse response = authService.login(request);
        LoginResponse loginResponse = authMapper.toLoginDto(response, new LoginResponse());
        cookieService.setAuthCookie(httpServletResponse, response);
        return ApiResponseBuilder.success(HttpStatus.OK, ApiMessage.AUTH_LOGIN_SUCCESS.getMessage(), loginResponse);
    }

    @PostMapping("/refresh")
    @Operation(summary = "Refresh access token", description = "Generates a new access token using a valid refresh token")
    public ResponseEntity<ApiResponse<RefreshTokenResponse>> refresh(
            @RequestBody RefreshTokenRequest request
    ) {
        var accessToken = authService.refresh(request);
        return ApiResponseBuilder.success(HttpStatus.OK, ApiMessage.AUTH_TOKEN_REFRESH_SUCCESS_MESSAGE.getMessage(), new RefreshTokenResponse(accessToken));
    }

    @PostMapping("/forgot-password")
    @Operation(summary = "Request password reset", description = "Sends a password reset email to the user's registered email address")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request
    ) {
        authService.forgotPassword(request);
        return ApiResponseBuilder.success(HttpStatus.OK, ApiMessage.AUTH_RESET_PASSWORD_EMAIL_SEND_SUCCESS.getMessage(), null);
    }

    @PostMapping("/reset-password")
    @Operation(summary = "Reset password", description = "Resets the user's password using the token sent via email")
    public ResponseEntity<ApiResponse<Void>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request
    ) {
        authService.resetPassword(request);
        return ApiResponseBuilder.success(HttpStatus.OK, "Password reset successfully", null);
    }
}
