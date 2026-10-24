package com.server.medicine.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine.dtos.MedicineCompanyAddRequest;
import com.server.medicine.dtos.MedicineCompanyDto;
import com.server.medicine.dtos.MedicineCompanyUpdateRequest;
import com.server.medicine.dtos.MedicineDto;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.mappers.MedicineCompanyMapper;
import com.server.medicine.services.MedicineCompanyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/medicines/companies")
public class MedicineCompanyController {
  private final MedicineCompanyService medicineCompanyService;
  private final MedicineCompanyMapper medicineCompanyMapper;

  @GetMapping
  public ResponseEntity<ApiResponse<List<MedicineCompanyDto>>> getAllMedicineCompany() {
    List<MedicineCompany> medicineCompanies = medicineCompanyService.getAll();
    List<MedicineCompanyDto> dtoList = medicineCompanyMapper.toDtoList(medicineCompanies);
    return ApiResponseBuilder.success(HttpStatus.OK, "All Medicine Company", dtoList);
  }

  @PostMapping
  public ResponseEntity<ApiResponse<MedicineCompanyDto>> createCompany(
    @Valid @RequestBody MedicineCompanyAddRequest request
    ) {
    MedicineCompany company = medicineCompanyService.createCompany(request);
    MedicineCompanyDto medicineCompanyDto = medicineCompanyMapper.toDto(company);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Successfully create medicine company", medicineCompanyDto);
  }

  @PutMapping("/{medicineId}")
  public ResponseEntity<ApiResponse<MedicineCompanyDto>> addMedicine(
    @PathVariable Long medicineId,
    @Valid @RequestBody MedicineCompanyUpdateRequest request
  ) {
    MedicineCompany company = medicineCompanyService.updateMedicineCompany(medicineId, request);
    MedicineCompanyDto medicineCompanyDto = medicineCompanyMapper.toDto(company);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully update medicine", medicineCompanyDto);
  }

  @DeleteMapping("/{medicineCompanyId}")
  public ResponseEntity<ApiResponse<MedicineDto>> deleteMedicine(
    @PathVariable Long medicineCompanyId
  ) {
    medicineCompanyService.deleteMedicineCompany(medicineCompanyId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully delete medicine", null);
  }
}
