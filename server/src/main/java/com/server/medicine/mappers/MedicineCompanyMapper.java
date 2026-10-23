package com.server.medicine.mappers;

import com.server.medicine.dtos.MedicineCompanyAddRequest;
import com.server.medicine.dtos.MedicineCompanyDto;
import com.server.medicine.entities.MedicineCompany;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface MedicineCompanyMapper {
  MedicineCompany toEntity(MedicineCompanyAddRequest medicineCompanyAddRequest);
  MedicineCompanyDto toDto(MedicineCompany medicineCompany);
}