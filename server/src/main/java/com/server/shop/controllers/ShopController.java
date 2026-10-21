package com.server.shop.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.dtos.ShopDto;
import com.server.shop.entities.Shop;
import com.server.shop.mappers.ShopMapper;
import com.server.shop.services.ShopService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequiredArgsConstructor
@RequestMapping("/shops")
public class ShopController {
  private final ShopService shopService;
  private final ShopMapper shopMapper;

  @GetMapping
  public ResponseEntity<ApiResponse<Set<ShopDto>>> getOwnShops() {
    Set<Shop> shops = shopService.getOwnShops();
    Set<ShopDto> shopDtos = shopMapper.toDtoList(shops);
    return ApiResponseBuilder.success(HttpStatus.OK, "All shops", shopDtos);
  }

  @PostMapping
  public ResponseEntity<ApiResponse<ShopDto>> createShop(
    @Valid @RequestBody ShopCreateRequest request
  ) {
    Shop shop = shopService.createShop(request);
    ShopDto shopDto = shopMapper.toDto(shop);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Shop successfully create", shopDto);
  }
}
