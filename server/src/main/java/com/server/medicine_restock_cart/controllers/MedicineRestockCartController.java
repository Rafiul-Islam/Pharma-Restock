package com.server.medicine_restock_cart.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine_restock_cart.dtos.*;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.services.MedicineRestockCartService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Null;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@Tag(name = "Medicine Restock Carts", description = "All medicine restock cart related endpoints")
@RequiredArgsConstructor
@RestController
@RequestMapping("/medicine-restock-carts")
public class MedicineRestockCartController {

  private final MedicineRestockCartService medicineRestockCartService;
  private final MedicineRestockCartMapper medicineRestockCartMapper;

  @GetMapping
  public ResponseEntity<ApiResponse<List<MedicineRestockCartDto>>> getAllCarts() {
    List<MedicineRestockCart> medicineRestockCarts = medicineRestockCartService.findAll();
    List<MedicineRestockCartDto> medicineRestockCartDtos = medicineRestockCartMapper.toDtoList(medicineRestockCarts);
    return ApiResponseBuilder.success(HttpStatus.OK, "All medicine restock carts", medicineRestockCartDtos);
  }

  @GetMapping("/{medicineRestockCartId}")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> getCart(
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.findById(medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Medicine restock cart", medicineRestockCartDto);
  }

  @PostMapping
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> createCart(
    @Valid @RequestBody CreateMedicineRestockCartRequest request
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.create(request);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "All medicine restock carts", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/draft")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> backToDraftCart(
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.backToDraftCart(medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart sent back to draft phase", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/pending")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> applyForApproveCart(
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.applyForApproveCart(medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart sent for approval", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/approve")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> approveCart(
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.approveCart(medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart Approved for delivery", medicineRestockCartDto);
  }

  @DeleteMapping("/{medicineRestockCartId}")
  public ResponseEntity<ApiResponse<Null>> deleteCart(
    @PathVariable UUID medicineRestockCartId
  ) {
    medicineRestockCartService.deleteCartById(medicineRestockCartId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully delete restock cart", null);
  }

  @DeleteMapping("/{medicineRestockCartId}/medicines")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> clearCart(
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.clearCart(medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully clear restock cart", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/medicine")
  public ResponseEntity<ApiResponse<MedicineRestockCartItemDto>> addToCart(
    @PathVariable UUID medicineRestockCartId,
    @Valid @RequestBody AddItemToMedicineRestockCartRequest request
  ) {
    MedicineRestockCartItem medicineRestockCartItem = medicineRestockCartService.addCartItem(medicineRestockCartId, request);
    MedicineRestockCartItemDto medicineRestockCartItemDto = medicineRestockCartMapper.toDto(medicineRestockCartItem);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Successfully add medicine to restock cart", medicineRestockCartItemDto);
  }

  @PutMapping("/{medicineRestockCartId}/medicine/{medicineId}")
  public ResponseEntity<ApiResponse<MedicineRestockCartItemDto>> updateCartItem(
    @PathVariable UUID medicineRestockCartId,
    @PathVariable Long medicineId,
    @Valid @RequestBody UpdateCartItemRequest request
  ) {
    MedicineRestockCartItem medicineRestockCartItem = medicineRestockCartService.updateCartItem(medicineRestockCartId, medicineId, request);
    MedicineRestockCartItemDto medicineRestockCartItemDto = medicineRestockCartMapper.toDto(medicineRestockCartItem);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully update medicine to restock cart", medicineRestockCartItemDto);
  }

  @DeleteMapping("/{medicineRestockCartId}/medicine/{medicineId}")
  public ResponseEntity<ApiResponse<Null>> deleteCartItem(
    @PathVariable UUID medicineRestockCartId,
    @PathVariable Long medicineId
  ) {
    medicineRestockCartService.deleteCartItem(medicineRestockCartId, medicineId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully delete medicine to restock cart", null);
  }
}