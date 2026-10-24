package com.server.medicine_restock_cart.dtos;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

@Data
public class AddItemToMedicineRestockCartRequest {
  @NotNull(message = "Medicine Id is required")
  @PositiveOrZero(message = "Medicine Id must be a positive number")
  private Long medicineId;

  @NotNull(message = "Medicine Quantity is required")
  @Positive(message = "Medicine Quantity must be a positive number")
  private Integer quantity;
}
