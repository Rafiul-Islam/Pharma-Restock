package com.server.medicine.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine.dtos.MedicineAddRequest;
import com.server.medicine.dtos.MedicineCompanyDto;
import com.server.medicine.dtos.MedicineDto;
import com.server.medicine.entities.Medicine;
import com.server.medicine.entities.MedicineCompany;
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
    Medicine company = medicineService.addMedicine(request);
    MedicineDto medicineCompanyDto = medicineMapper.toDto(company);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Successfully create medicine", medicineCompanyDto);
  }
}
