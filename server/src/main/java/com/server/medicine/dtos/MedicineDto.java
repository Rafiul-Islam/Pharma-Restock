package com.server.medicine.dtos;

import lombok.Data;

@Data
public class MedicineDto {
  private final Long id;
  private final String name;
  private final Integer power;
}