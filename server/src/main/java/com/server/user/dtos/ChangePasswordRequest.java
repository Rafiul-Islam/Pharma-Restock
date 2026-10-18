package com.server.user.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ChangePasswordRequest {
  @NotBlank(message = "Old password is required")
  @Size(min = 6, max = 30, message = "Old Password must be between 6 and 30 characters long")
  @Pattern.List({
    @Pattern(regexp = ".*[a-z].*", message = "Old Password must contain at least one lowercase letter"),
    @Pattern(regexp = ".*[A-Z].*", message = "Old Password must contain at least one uppercase letter"),
    @Pattern(regexp = ".*\\d.*", message = "Old Password must contain at least one digit"),
    @Pattern(regexp = ".*[^a-zA-Z0-9].*", message = "Old Password must contain at least one special character")
  })
  private String oldPassword;

  @NotBlank(message = "New password is required")
  @Size(min = 6, max = 30, message = "New Password must be between 6 and 30 characters long")
  @Pattern.List({
    @Pattern(regexp = ".*[a-z].*", message = "New Password must contain at least one lowercase letter"),
    @Pattern(regexp = ".*[A-Z].*", message = "New Password must contain at least one uppercase letter"),
    @Pattern(regexp = ".*\\d.*", message = "New Password must contain at least one digit"),
    @Pattern(regexp = ".*[^a-zA-Z0-9].*", message = "New Password must contain at least one special character")
  })
  private String newPassword;
}
