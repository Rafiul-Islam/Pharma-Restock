package com.server.medicine.mappers;

import com.server.medicine.dtos.MedicineCompanyAddRequest;
import com.server.medicine.dtos.MedicineCompanyDto;
import com.server.medicine.dtos.MedicineCompanyUpdateRequest;
import com.server.medicine.dtos.MedicineUpdateRequest;
import com.server.medicine.entities.MedicineCompany;
import org.mapstruct.*;

import java.util.List;
import java.util.Set;

@Mapper(componentModel = "spring")
public interface MedicineCompanyMapper {
  MedicineCompany toEntity(MedicineCompanyAddRequest medicineCompanyAddRequest);
  MedicineCompanyDto toDto(MedicineCompany medicineCompany);
  List<MedicineCompanyDto> toDtoList(List<MedicineCompany> medicineCompany);
  MedicineCompany convertTo(MedicineCompanyUpdateRequest request, @MappingTarget MedicineCompany existingMedicine);
}