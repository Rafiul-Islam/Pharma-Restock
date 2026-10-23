package com.server.auth.dtos;

import com.server.common.validations.LowerCase;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ResetPasswordRequest {
  @NotNull(message = "Token is required")
  @NotEmpty(message = "Token is required")
  private String token;

  @NotNull(message = "Email is required")
  @NotEmpty(message = "Email cannot be empty")
  @Email(message = "Email should be valid")
  @LowerCase(message = "Email should be in lowercase")
  private String email;

  @NotBlank(message = "New password is required")
  @Size(min = 6, max = 30, message = "New Password must be between 6 and 30 characters long")
  @Pattern.List({
    @Pattern(regexp = ".*[a-z].*", message = "New Password must contain at least one lowercase letter"),
    @Pattern(regexp = ".*[A-Z].*", message = "New Password must contain at least one uppercase letter"),
    @Pattern(regexp = ".*\\d.*", message = "New Password must contain at least one digit"),
    @Pattern(regexp = ".*[^a-zA-Z0-9].*", message = "New Password must contain at least one special character")
  })
  private String newPassword;

  @NotBlank(message = "Confirm password is required")
  @Size(min = 6, max = 30, message = "Confirm Password must be between 6 and 30 characters long")
  @Pattern.List({
    @Pattern(regexp = ".*[a-z].*", message = "Confirm Password must contain at least one lowercase letter"),
    @Pattern(regexp = ".*[A-Z].*", message = "Confirm Password must contain at least one uppercase letter"),
    @Pattern(regexp = ".*\\d.*", message = "Confirm Password must contain at least one digit"),
    @Pattern(regexp = ".*[^a-zA-Z0-9].*", message = "Confirm Password must contain at least one special character")
  })
  private String confirmPassword;
}