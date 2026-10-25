package com.server.medicine_restock_cart.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.io.Serializable;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class UpdateCartItemRequest implements Serializable {
  @NotNull(message = "Medicine Quantity is required")
  @Positive(message = "Medicine Quantity must be a positive number")
  private Integer quantity;
}