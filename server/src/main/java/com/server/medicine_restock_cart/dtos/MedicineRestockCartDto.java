package com.server.medicine_restock_cart.dtos;

import com.server.shop.dtos.ShopDto;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Data
public class MedicineRestockCartDto {
  private UUID id;
  private String title;
  private String status;
  private ShopDto shop;
  private List<MedicineRestockCartItemDto> cartItems = new ArrayList<>();
  private Integer total = 0;
}
