package com.server.medicine_restock_cart.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;

import java.io.Serializable;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class CreateMedicineRestockCartRequest {
  @NotNull(message = "Title is required")
  @NotBlank(message = "Title cannot be null or blank")
  @Size(min = 3, max = 255, message = "Title must be between 3 and 255 characters long")
  private final String title;
}