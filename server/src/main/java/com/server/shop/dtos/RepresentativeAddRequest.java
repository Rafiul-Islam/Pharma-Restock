package com.server.shop.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.server.common.validations.LowerCase;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class RepresentativeAddRequest {
  @NotNull(message = "Representative name is required" )
  @NotBlank(message = "Representative name cannot be blank")
  @Size(min = 3, max = 255, message = "Representative name must be 3 to 255 characters long" )
  private String name;

  @NotNull(message = "Representative email is required")
  @NotBlank(message = "Representative email is required" )
  @Email(message = "Representative email must be valid" )
  @LowerCase(message = "Representative email must be in lowercase" )
  private String email;

  @NotNull(message = "Representative phone number is required")
  @NotBlank(message = "Representative phone number cannot be blank")
  @Pattern(
    regexp = "^(?:\\+?88)?01[3-9]\\d{8}$",
    message = "Please provide a valid Bangladeshi phone number"
  )
  private String phone;
}
