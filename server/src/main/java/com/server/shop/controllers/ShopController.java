package com.server.shop.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.shop.dtos.AddShopEmployeeRequest;
import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.dtos.ShopDto;
import com.server.shop.entities.Shop;
import com.server.shop.mappers.ShopMapper;
import com.server.shop.services.ShopService;
import com.server.user.dtos.UserDto;
import com.server.user.entities.User;
import com.server.user.mappers.UserMapper;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Null;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequiredArgsConstructor
@Tag(name = "Shop Management", description = "Endpoints for managing pharmacy shops and their employees")
@RequestMapping("/shops")
@SecurityRequirement(name = "bearerAuth")
public class ShopController {
  private final ShopService shopService;
  private final ShopMapper shopMapper;
  private final UserMapper userMapper;

  @GetMapping
  @Operation(summary = "Get user's shops", description = "Retrieves all shops owned by the authenticated user")
  public ResponseEntity<ApiResponse<Set<ShopDto>>> getOwnShops() {
    Set<Shop> shops = shopService.getOwnShops();
    Set<ShopDto> shopDtos = shopMapper.toDtoList(shops);
    return ApiResponseBuilder.success(HttpStatus.OK, "Your all shops", shopDtos);
  }

  @PostMapping
  @Operation(summary = "Create new shop", description = "Registers a new pharmacy shop for the authenticated user")
  public ResponseEntity<ApiResponse<ShopDto>> createShop(
    @Valid @RequestBody ShopCreateRequest request
  ) {
    Shop shop = shopService.createShop(request);
    ShopDto shopDto = shopMapper.toDto(shop);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Shop successfully create", shopDto);
  }

  @PostMapping("/{shopId}/employee")
  @Operation(summary = "Add shop employee", description = "Adds an employee to a specific shop")
  public ResponseEntity<ApiResponse<Null>> addShopEmployee(
    @PathVariable Long shopId,
    @Valid @RequestBody AddShopEmployeeRequest request
  ) {
    shopService.addShopEmployee(shopId, request);
    return ApiResponseBuilder.success(HttpStatus.OK, "Employee added successfully", null);
  }

  @GetMapping("/{shopId}/employees")
  @Operation(summary = "Get shop employees", description = "Retrieves all employees belonging to a specific shop")
  public ResponseEntity<ApiResponse<Set<UserDto>>> getShopEmployees(
    @PathVariable Long shopId
  ) {
    Set<User> shopEmployees = shopService.getShopEmployees(shopId);
    Set<UserDto> userDtos = userMapper.toDtoList(shopEmployees);
    return ApiResponseBuilder.success(HttpStatus.OK, "All employees of shop ID " + shopId, userDtos);
  }
}
