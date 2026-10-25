package com.server.medicine_restock_cart.dtos;

import lombok.Data;

@Data
public class MedicineRestockCartItemDto {
  private MedicineRestockCartMedicineDto medicine;
  private String lastUpdatedBy;
  private int quantity;
}
