package com.server.medicine.mappers;

import com.server.medicine.dtos.MedicineAddRequest;
import com.server.medicine.dtos.MedicineDto;
import com.server.medicine.entities.Medicine;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface MedicineMapper {
  Medicine toEntity(MedicineAddRequest medicineAddRequest);
  MedicineDto toDto(Medicine medicine);
}