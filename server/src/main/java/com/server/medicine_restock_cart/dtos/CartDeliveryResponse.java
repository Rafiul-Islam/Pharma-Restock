package com.server.medicine_restock_cart.dtos;

import com.server.shop.dtos.ShopDto;

import java.util.List;
import java.util.Map;

public record CartDeliveryResponse(
  ShopDto shop,
  Map<String, List<MedicineRestockCartItemDto>> representativeItemsMap
) {}
