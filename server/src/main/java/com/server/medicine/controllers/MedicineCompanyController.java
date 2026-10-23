package com.server.medicine.controllers;

import com.server.common.dtos.ApiResponse;
import com.server.common.dtos.ApiResponseBuilder;
import com.server.medicine.dtos.MedicineCompanyAddRequest;
import com.server.medicine.dtos.MedicineCompanyDto;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.mappers.MedicineCompanyMapper;
import com.server.medicine.services.MedicineCompanyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
@RequestMapping("/medicines/companies")
public class MedicineCompanyController {
  private final MedicineCompanyService medicineCompanyService;
  private final MedicineCompanyMapper medicineCompanyMapper;

  @PostMapping
  public ResponseEntity<ApiResponse<MedicineCompanyDto>> createCompany(
    @Valid @RequestBody MedicineCompanyAddRequest request
    ) {
    MedicineCompany company = medicineCompanyService.createCompany(request);
    MedicineCompanyDto medicineCompanyDto = medicineCompanyMapper.toDto(company);
    return ApiResponseBuilder.success(HttpStatus.CREATED, "Successfully create medicine company", medicineCompanyDto);
  }
}
