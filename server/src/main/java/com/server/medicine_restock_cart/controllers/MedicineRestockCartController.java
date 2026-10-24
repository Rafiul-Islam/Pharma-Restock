package com.server.medicine_restock_cart.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine_restock_cart.dtos.MedicineRestockCartDto;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.services.MedicineRestockCartService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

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
}