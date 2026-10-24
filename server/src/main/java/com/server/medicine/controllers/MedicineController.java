package com.server.medicine.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine.dtos.MedicineAddRequest;
import com.server.medicine.dtos.MedicineDto;
import com.server.medicine.dtos.MedicineUpdateRequest;
import com.server.medicine.entities.Medicine;
import com.server.medicine.mappers.MedicineMapper;
import com.server.medicine.services.MedicineService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/medicines")
public class MedicineController {
  private final MedicineService medicineService;
  private final MedicineMapper medicineMapper;

  @GetMapping
  public ResponseEntity<ApiResponse<List<MedicineDto>>> getAllMedicine() {
    List<Medicine> medicines = medicineService.getAll();
    List<MedicineDto> dtoList = medicineMapper.toDtoList(medicines);
    return ApiResponseBuilder.success(HttpStatus.OK, "All Medicine", dtoList);
  }

  @PostMapping
  public ResponseEntity<ApiResponse<MedicineDto>> addMedicine(
    @Valid @RequestBody MedicineAddRequest request
    ) {
    Medicine medicine = medicineService.addMedicine(request);
    MedicineDto medicineDto = medicineMapper.toDto(medicine);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Successfully create medicine", medicineDto);
  }

  @PutMapping("/{medicineId}")
  public ResponseEntity<ApiResponse<MedicineDto>> addMedicine(
    @PathVariable Long medicineId,
    @Valid @RequestBody MedicineUpdateRequest request
  ) {
    Medicine medicine = medicineService.updateMedicine(medicineId, request);
    MedicineDto medicineDto = medicineMapper.toDto(medicine);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully update medicine", medicineDto);
  }

  @DeleteMapping("/{medicineId}")
  public ResponseEntity<ApiResponse<MedicineDto>> deleteMedicine(
    @PathVariable Long medicineId
  ) {
    medicineService.deleteMedicine(medicineId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully delete medicine", null);
  }

}
