package com.server.medicine.mappers;

import com.server.medicine.dtos.MedicineCompanyRepresentativeDto;
import com.server.medicine.entities.MedicineCompanyRepresentative;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.Set;

@Mapper(componentModel = "spring")
public interface MedicineCompanyRepresentativeMapper {
  @Mapping(source = "medicineCompany", target = "company")
  @Mapping(source = "updatedBy.name", target = "lastUpdatedBy")
  MedicineCompanyRepresentativeDto toDto(MedicineCompanyRepresentative medicineCompanyRepresentative);
  Set<MedicineCompanyRepresentativeDto> toDtos(Set<MedicineCompanyRepresentative> representatives);
}