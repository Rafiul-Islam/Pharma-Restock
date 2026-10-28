package com.server.medicine.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class MedicineCompanyRepresentativeDto {
  private final Long id;
  private final String name;
  private final String email;
  private final String phone;
  private final MedicineCompanyDto company;
  private final String lastUpdatedBy;
}