package com.server.medicine.mappers;

import com.server.medicine.dtos.MedicineAddRequest;
import com.server.medicine.dtos.MedicineDto;
import com.server.medicine.dtos.MedicineUpdateRequest;
import com.server.medicine.entities.Medicine;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface MedicineMapper {
  Medicine toEntity(MedicineAddRequest medicineAddRequest);
  Medicine convertTo(MedicineUpdateRequest medicineAddRequest, @MappingTarget Medicine medicine);

  @Mapping(source = "company.name", target = "company")
  @Mapping(source = "company.id", target = "companyId")
  MedicineDto toDto(Medicine medicine);

  List<MedicineDto> toDtoList(List<Medicine> medicine);
}