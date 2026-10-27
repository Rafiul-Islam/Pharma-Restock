package com.server.medicine_restock_cart.dtos;

import lombok.Data;

import java.util.List;

@Data
public class AddItemListToMedicineRestockCartRequest {
  private List<AddItemToMedicineRestockCartRequest> medicines;
}
