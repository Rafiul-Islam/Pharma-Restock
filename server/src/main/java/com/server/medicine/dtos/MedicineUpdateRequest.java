package com.server.medicine.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;

import java.io.Serializable;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class MedicineUpdateRequest {
  @NotBlank(message = "Medicine name is required")
  @Size(min = 3, max = 100, message = "Medicine name must be between 3 and 100 characters")
  private String name;

  @NotNull(message = "Medicine power/strength is required")
  @PositiveOrZero(message = "Medicine power must be zero or a positive number")
  private Integer power;

  @NotNull(message = "Company ID is required")
  private Long companyId;
}