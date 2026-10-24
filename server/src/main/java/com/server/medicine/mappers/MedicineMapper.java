package com.server.medicine.mappers;

import com.server.medicine.dtos.MedicineAddRequest;
import com.server.medicine.dtos.MedicineDto;
import com.server.medicine.entities.Medicine;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface MedicineMapper {
  Medicine toEntity(MedicineAddRequest medicineAddRequest);

  @Mapping(source = "company.name", target = "company")
  MedicineDto toDto(Medicine medicine);

  List<MedicineDto> toDtoList(List<Medicine> medicine);
}