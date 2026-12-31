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
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@Tag(name = "Medicine Company Management", description = "Endpoints for managing pharmaceutical companies and their associated medicines")
@RequestMapping("/medicines/companies")
@SecurityRequirement(name = "bearerAuth")
public class MedicineCompanyController {
  private final MedicineCompanyService medicineCompanyService;
  private final MedicineCompanyMapper medicineCompanyMapper;

  @GetMapping
  @Operation(summary = "Get all medicine companies", description = "Retrieves a list of all registered pharmaceutical companies")
  public ResponseEntity<ApiResponse<List<MedicineCompanyDto>>> getAllMedicineCompany() {
    List<MedicineCompany> medicineCompanies = medicineCompanyService.getAll();
    List<MedicineCompanyDto> dtoList = medicineCompanyMapper.toDtoList(medicineCompanies);
    return ApiResponseBuilder.success(HttpStatus.OK, "All Medicine Company", dtoList);
  }

  @PostMapping
  @Operation(summary = "Create medicine company", description = "Registers a new pharmaceutical company")
  public ResponseEntity<ApiResponse<MedicineCompanyDto>> createCompany(
    @Valid @RequestBody MedicineCompanyAddRequest request
    ) {
    MedicineCompany company = medicineCompanyService.createCompany(request);
    MedicineCompanyDto medicineCompanyDto = medicineCompanyMapper.toDto(company);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Successfully create medicine company", medicineCompanyDto);
  }

  @PutMapping("/{medicineCompanyId}")
  @Operation(summary = "Update medicine company", description = "Updates an existing medicine company with new information")
  public ResponseEntity<ApiResponse<MedicineCompanyDto>> addMedicine(
    @PathVariable Long medicineCompanyId,
    @Valid @RequestBody MedicineCompanyUpdateRequest request
  ) {
    MedicineCompany company = medicineCompanyService.updateMedicineCompany(medicineCompanyId, request);
    MedicineCompanyDto medicineCompanyDto = medicineCompanyMapper.toDto(company);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully update medicine", medicineCompanyDto);
  }

  @DeleteMapping("/{medicineCompanyId}")
  @Operation(summary = "Delete medicine company", description = "Permanently removes a medicine company from the system")
  public ResponseEntity<ApiResponse<MedicineDto>> deleteMedicine(
    @PathVariable Long medicineCompanyId
  ) {
    medicineCompanyService.deleteMedicineCompany(medicineCompanyId);
    return ApiResponseBuilder.success(HttpStatus.OK, "Successfully delete medicine", null);
  }
}
