package com.server.shop.dtos;

import com.server.user.enums.Role;
import com.server.common.validations.LowerCase;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ShopEmployeeAddRequest {
  @NotBlank(message = "Name is required" )
  @Size(min = 3, max = 255, message = "Name must be 3 to 255 characters long" )
  private String name;

  @NotNull(message = "Email is required")
  @NotBlank(message = "Email is required" )
  @Email(message = "Email must be valid" )
  @LowerCase(message = "Email must be in lowercase" )
  private String email;

  @NotNull(message = "Password is required")
  @NotEmpty(message = "Password cannot be empty")
  @Size(min = 6, max = 30, message = "Password must be between 6 and 30 characters")
  @Pattern.List({
    @Pattern(regexp = ".*[A-Z].*", message = "Password must contain at least one uppercase letter"),
    @Pattern(regexp = ".*[a-z].*", message = "Password must contain at least one lowercase letter"),
    @Pattern(regexp = ".*\\d.*", message = "Password must contain at least one digit"),
    @Pattern(regexp = ".*[^A-Za-z0-9].*", message = "Password must contain at least one special character")
  })
  private String password;

  @NotNull(message = "Role is required")
  @Enumerated(EnumType.STRING)
  private Role role;
}
