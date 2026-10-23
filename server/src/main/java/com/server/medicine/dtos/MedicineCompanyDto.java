package com.server.medicine.dtos;

public record MedicineCompanyDto(
  Long id,
  String name,
  String website,
  String officeAddress
) {
}