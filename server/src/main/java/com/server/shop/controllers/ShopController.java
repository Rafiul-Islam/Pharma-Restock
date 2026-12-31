package com.server.shop.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine.dtos.MedicineCompanyDto;
import com.server.medicine.dtos.MedicineCompanyRepresentativeDto;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.entities.MedicineCompanyRepresentative;
import com.server.medicine.mappers.MedicineCompanyMapper;
import com.server.medicine.mappers.MedicineCompanyRepresentativeMapper;
import com.server.shop.dtos.RepresentativeAddRequest;
import com.server.shop.dtos.ShopEmployeeAddRequest;
import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.dtos.ShopDto;
import com.server.shop.dtos.ShopVerifyRequest;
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

import java.util.List;
import java.util.Set;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@Tag(name = "Shop Management", description = "Endpoints for managing pharmacy shops and their employees")
@RequestMapping("/shops")
@SecurityRequirement(name = "bearerAuth")
public class ShopController {
  private final ShopService shopService;
  private final ShopMapper shopMapper;
  private final UserMapper userMapper;
  private final MedicineCompanyRepresentativeMapper medicineCompanyRepresentativeMapper;
  private final MedicineCompanyMapper medicineCompanyMapper;

  @GetMapping
  @Operation(summary = "Get user's shops", description = "Retrieves all shops owned by the authenticated user")
  public ResponseEntity<ApiResponse<Set<ShopDto>>> getOwnShops() {
    Set<Shop> shops = shopService.getOwnShops();
    Set<ShopDto> shopDtos = shopMapper.toDtoList(shops);
    return ApiResponseBuilder.success(HttpStatus.OK, "Your all shops", shopDtos);
  }

  @GetMapping("/admin")
  @Operation(summary = "Get all shops (admin)", description = "Retrieves all shops filtered by verification status and an optional search term, for platform administrators")
  public ResponseEntity<ApiResponse<List<ShopDto>>> getAllShopsForAdmin(
    @RequestParam("status") String status,
    @RequestParam(value = "search", required = false) String search
  ) {
    boolean verified = "VERIFIED".equalsIgnoreCase(status);
    List<Shop> shops = shopService.getShopsByVerificationStatus(verified, search);
    List<ShopDto> shopDtos = shopMapper.toDtoList(shops);
    return ApiResponseBuilder.success(HttpStatus.OK, "Shops filtered by status " + status, shopDtos);
  }

  @PatchMapping("/{shopId}/verify")
  @Operation(summary = "Verify or unverify shop", description = "Sets the verification status of a specific shop")
  public ResponseEntity<ApiResponse<ShopDto>> setShopVerificationStatus(
    @PathVariable Long shopId,
    @Valid @RequestBody ShopVerifyRequest request
  ) {
    Shop shop = shopService.setShopVerified(shopId, request.getVerified());
    ShopDto shopDto = shopMapper.toDto(shop);
    return ApiResponseBuilder.success(HttpStatus.OK, "Shop verification status updated", shopDto);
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

  @DeleteMapping("/{shopId}")
  @Operation(summary = "Delete shop", description = "Deletes an existing pharmacy shop for the authenticated user")
  public ResponseEntity<ApiResponse<Void>> deleteShop(
    @PathVariable Long shopId
  ) {
    shopService.deleteShop(shopId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Shop successfully deleted", null);
  }

  @PostMapping("/{shopId}/employee")
  @Operation(summary = "Add shop employee", description = "Adds an employee to a specific shop")
  public ResponseEntity<ApiResponse<Null>> addShopEmployee(
    @PathVariable Long shopId,
    @Valid @RequestBody ShopEmployeeAddRequest request
  ) {
    shopService.addShopEmployee(shopId, request);
    return ApiResponseBuilder.success(HttpStatus.OK, "Employee added successfully", null);
  }

  @DeleteMapping("/{shopId}/employee/{employeeId}")
  @Operation(summary = "Remove shop employee", description = "Removes an employee from a specific shop")
  public ResponseEntity<ApiResponse<Void>> removeShopEmployee(
    @PathVariable Long shopId,
    @PathVariable Long employeeId
  ) {
    shopService.removeShopEmployee(shopId, employeeId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Employee removed successfully", null);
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

  @GetMapping("/{shopId}/representatives")
  @Operation(summary = "Get shop representatives", description = "Retrieves all representatives belonging to a specific shop")
  public ResponseEntity<ApiResponse<Set<MedicineCompanyRepresentativeDto>>> getShopRepresentatives(
    @PathVariable Long shopId
  ) {
    Set<MedicineCompanyRepresentative> representatives = shopService.getShopRepresentatives(shopId);
    Set<MedicineCompanyRepresentativeDto> representativeDtos = medicineCompanyRepresentativeMapper.toDtos(representatives);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully retrieved all representatives for shop ID " + shopId, representativeDtos);
  }

  @PostMapping("/{shopId}/medicine-companies/{companyId}/representative")
  @Operation(summary = "Set shop medicine company representative", description = "Sets or updates the representative for a specific medicine company belonging to a shop")
  public ResponseEntity<ApiResponse<MedicineCompanyRepresentativeDto>> setShopMedicineCompanyRepresentative(
    @PathVariable Long shopId,
    @PathVariable Long companyId,
    @RequestBody RepresentativeAddRequest request
  ) {
    MedicineCompanyRepresentative medicineCompanyRepresentative = shopService.setShopMedicineCompanyRepresentative(shopId, companyId, request);
    MedicineCompanyRepresentativeDto medicineCompanyRepresentativeDto = medicineCompanyRepresentativeMapper.toDto(medicineCompanyRepresentative);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully set representative for shop ID " + shopId + " and company ID " + companyId, medicineCompanyRepresentativeDto);
  }

  @GetMapping("/{shopId}/carts/{medicineRestockCartId}/medicine-companies")
  @Operation(summary = "Get shop representatives", description = "Retrieves all medicine companies belonging to a specific cart of specific shop shop")
  public ResponseEntity<ApiResponse<List<MedicineCompanyDto>>> getCartItemsCompanies(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    List<MedicineCompany> representatives = shopService.getCartItemsCompanies(shopId, medicineRestockCartId);
    List<MedicineCompanyDto> representativeDtos = medicineCompanyMapper.toDtoList(representatives);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully retrieved all companies for a shop's cart", representativeDtos);
  }

  @GetMapping("/{shopId}/carts/{medicineRestockCartId}/representatives")
  @Operation(summary = "Get shop representatives", description = "Retrieves all representatives belonging to a specific cart of specific shop shop")
  public ResponseEntity<ApiResponse<Set<MedicineCompanyRepresentativeDto>>> getCartItemsCompanyRepresentatives(
    @PathVariable Long shopId,
    @PathVariable UUID medicineRestockCartId
  ) {
    Set<MedicineCompanyRepresentative> representatives = shopService.getCartItemsCompanyRepresentatives(shopId, medicineRestockCartId);
    Set<MedicineCompanyRepresentativeDto> representativeDtos = medicineCompanyRepresentativeMapper.toDtos(representatives);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully retrieved all representatives for shop ID " + shopId, representativeDtos);
  }
}
