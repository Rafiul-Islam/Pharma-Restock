package com.server.medicine.dtos;

import lombok.Data;

@Data
public class MedicineDto {
  private Long id;
  private String name;
  private Integer power;
  private Long companyId;
  private String company;
}