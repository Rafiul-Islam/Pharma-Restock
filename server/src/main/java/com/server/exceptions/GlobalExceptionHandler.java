package com.server.exceptions;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.user.exceptions.InvalidPasswordException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ApiResponse<Object>> handleMethodArgumentNotValidException(MethodArgumentNotValidException e) {
    var firstErrorMessage = e.getBindingResult().getAllErrors().get(0).getDefaultMessage();
    log.error(firstErrorMessage);
    return ApiResponseBuilder.failed(HttpStatus.BAD_REQUEST, firstErrorMessage, null);
  }

  @ExceptionHandler(DuplicateEmailException.class)
  public ResponseEntity<ApiResponse<Object>> handleEmailAlreadyExistsException(DuplicateEmailException e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.BAD_REQUEST, e.getMessage(), null);
  }

  @ExceptionHandler(NotFoundException.class)
  public ResponseEntity<ApiResponse<Object>> handleNotFoundException(NotFoundException e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.NOT_FOUND, e.getMessage(), null);
  }

  @ExceptionHandler(AuthenticationException.class)
  public ResponseEntity<ApiResponse<Object>> handleAuthenticationException(AuthenticationException e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.UNAUTHORIZED, e.getMessage(), null);
  }

  @ExceptionHandler(AuthorizationException.class)
  public ResponseEntity<ApiResponse<Object>> handleAuthorizationException(AuthorizationException e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.FORBIDDEN, e.getMessage(), null);
  }

  @ExceptionHandler(IllegalArgumentException.class)
  public ResponseEntity<ApiResponse<Object>> handleRuntimeException(IllegalArgumentException e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.BAD_REQUEST, e.getMessage(), null);
  }

  @ExceptionHandler(HttpMessageNotReadableException.class)
  public ResponseEntity<ApiResponse<Object>> handleJsonParseException(HttpMessageNotReadableException exception) {
    log.error("HttpMessageNotReadableException: {}", exception.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.BAD_REQUEST, "Invalid request parameters", null);
  }

  @ExceptionHandler(AccessDeniedException.class)
  public ResponseEntity<ApiResponse<Object>> handleAccessDenied(AccessDeniedException exception) {
    log.error("AccessDeniedException: {}", exception.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.FORBIDDEN, exception.getMessage(), null);
  }

  @ExceptionHandler(InvalidPasswordException.class)
  public ResponseEntity<ApiResponse<Object>> handleInvalidPassword(InvalidPasswordException exception) {
    log.error("InvalidPasswordException: {}", exception.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.UNAUTHORIZED, exception.getMessage(), null);
  }

  @ExceptionHandler(BadCredentialsException.class)
  public ResponseEntity<ApiResponse<Object>> handleBadCredentials(BadCredentialsException exception) {
    log.error("BadCredentialsException: {}", exception.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.UNAUTHORIZED, "Invalid email or password", null);
  }

  @ExceptionHandler(RuntimeException.class)
  public ResponseEntity<ApiResponse<Object>> handleRuntimeException(RuntimeException e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.BAD_REQUEST, e.getMessage(), null);
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<ApiResponse<Object>> handleException(Exception e) {
    log.error(e.getMessage());
    return ApiResponseBuilder.failed(HttpStatus.BAD_REQUEST, e.getMessage(), null);
  }

}
