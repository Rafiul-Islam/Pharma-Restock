package com.server.medicine_restock_cart.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine_restock_cart.dtos.*;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.services.MedicineRestockCartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Null;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Tag(name = "Medicine Restock Carts", description = "All medicine restock cart related endpoints")
@RequiredArgsConstructor
@RestController
@RequestMapping("/shops/{shopId}/medicine-restock-carts")
@SecurityRequirement(name = "bearerAuth")
public class MedicineRestockCartController {

  private final MedicineRestockCartService medicineRestockCartService;
  private final MedicineRestockCartMapper medicineRestockCartMapper;

  @GetMapping
  @Operation(summary = "Get all restock carts", description = "Retrieves a list of all medicine restock carts")
  public ResponseEntity<ApiResponse<Set<MedicineRestockCartDto>>> getAllCarts(
    @PathVariable Long shopId
  ) {
    Set<MedicineRestockCart> medicineRestockCarts = medicineRestockCartService.findAll(shopId);
    Set<MedicineRestockCartDto> medicineRestockCartDtos = medicineRestockCartMapper.toDtos(medicineRestockCarts);
    return ApiResponseBuilder.success(HttpStatus.OK, "All medicine restock carts", medicineRestockCartDtos);
  }

  @GetMapping("/{medicineRestockCartId}")
  @Operation(summary = "Get restock cart by ID", description = "Retrieves a specific medicine restock cart by its UUID")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> getCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.findById(shopId, medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Medicine restock cart", medicineRestockCartDto);
  }

  @PostMapping
  @Operation(summary = "Create restock cart", description = "Creates a new medicine restock cart")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> createCart(
    @PathVariable Long shopId,
    @Valid @RequestBody CreateMedicineRestockCartRequest request
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.create(shopId, request);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "All medicine restock carts", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/draft")
  @Operation(summary = "Send cart back to draft", description = "Returns a restock cart to draft status")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> backToDraftCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.backToDraftCart(shopId, medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart sent back to draft phase", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/pending")
  @Operation(summary = "Apply for cart approval", description = "Submits a restock cart for approval")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> applyForApproveCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.applyForApproveCart(shopId, medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart sent for approval", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/approve")
  @Operation(summary = "Approve restock cart", description = "Approves a restock cart for delivery")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> approveCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.approveCart(shopId, medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart Approved for delivery", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/delivery")
  @Operation(summary = "Deliver cart order to representative", description = "Delivers a restock cart order to the designated company representative")
  public ResponseEntity<ApiResponse<CartDeliveryResponse>> deliverCartOrderToRepresentative(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    CartDeliveryResponse cartDeliveryResponse = medicineRestockCartService.deliverCartOrderToRepresentative(shopId, medicineRestockCartId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Cart order successfully delivered to representatives", cartDeliveryResponse);
  }

  @DeleteMapping("/{medicineRestockCartId}")
  @Operation(summary = "Delete restock cart", description = "Permanently removes a restock cart from the system")
  public ResponseEntity<ApiResponse<Null>> deleteCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    medicineRestockCartService.deleteCartById(shopId, medicineRestockCartId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully delete restock cart", null);
  }

  @DeleteMapping("/{medicineRestockCartId}/medicines")
  @Operation(summary = "Clear restock cart", description = "Removes all medicines from a restock cart")
  public ResponseEntity<ApiResponse<MedicineRestockCartDto>> clearCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    MedicineRestockCart medicineRestockCart = medicineRestockCartService.clearCart(shopId, medicineRestockCartId);
    MedicineRestockCartDto medicineRestockCartDto = medicineRestockCartMapper.toDto(medicineRestockCart);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully clear restock cart", medicineRestockCartDto);
  }

  @PostMapping("/{medicineRestockCartId}/medicines")
  @Operation(summary = "Add medicine list to cart", description = "Adds a medicine list to a restock cart")
  public ResponseEntity<ApiResponse<List<MedicineRestockCartItemDto>>> addItemsToCart(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId,
    @Valid @RequestBody AddItemListToMedicineRestockCartRequest request
  ) {
    List<MedicineRestockCartItem> medicineRestockCartItems = medicineRestockCartService.addItemsToCart(shopId, medicineRestockCartId, request);
    List<MedicineRestockCartItemDto> medicineRestockCartItemDtos = medicineRestockCartMapper.toCartItemDtoList(medicineRestockCartItems);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully add medicine list to restock cart", medicineRestockCartItemDtos);
  }
}