package com.server.medicine_restock_cart.dtos;

import lombok.Data;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Data
public class MedicineRestockCartDto {
  private UUID id;
  private List<MedicineRestockCartItemDto> medicines = new ArrayList<>();
  private BigDecimal total = BigDecimal.ZERO;
}
