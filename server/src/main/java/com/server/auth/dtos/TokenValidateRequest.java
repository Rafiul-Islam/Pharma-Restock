package com.server.auth.dtos;

import com.server.common.validations.LowerCase;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class TokenValidateRequest {
  @NotNull(message = "Token is required")
  private String token;

  @NotNull(message = "Email is required")
  @NotEmpty(message = "Email cannot be empty")
  @Email(message = "Email should be valid")
  @LowerCase(message = "Email should be in lowercase")
  private String email;
}
