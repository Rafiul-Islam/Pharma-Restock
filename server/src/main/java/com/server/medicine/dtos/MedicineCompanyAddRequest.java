package com.server.medicine.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;
import org.hibernate.validator.constraints.URL;

@Data
public class MedicineCompanyAddRequest {
  @NotNull(message = "Company name is missing")
  @NotBlank(message = "Company name cannot be blank")
  @Size(max = 255, message = "Company name must not exceed 255 characters")
  private final String name;

  @NotNull(message = "Email is missing")
  @NotBlank(message = "Email cannot be blank")
  @Email(message = "Please provide a valid email address")
  private final String email;

  @NotNull(message = "Website is missing")
  @NotBlank(message = "Website cannot be blank")
  @URL(message = "Please provide a valid URL (e.g., https://www.example.com)")
  private final String website;

  @NotNull(message = "Phone number is missing")
  @NotBlank(message = "Phone number cannot be blank")
  @Pattern(
    regexp = "^(?:\\+?88)?01[3-9]\\d{8}$",
    message = "Please provide a valid Bangladeshi phone number"
  )
  private final String phoneNumber;

  @NotNull(message = "Office address is missing")
  @NotBlank(message = "Office address cannot be blank")
  @Size(max = 1000, message = "Office address must not exceed 1000 characters")
  private final String officeAddress;
}