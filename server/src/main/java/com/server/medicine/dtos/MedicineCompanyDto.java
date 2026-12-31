package com.server.medicine.dtos;

import lombok.Data;

@Data
public class MedicineCompanyDto {
    private Long id;
    private String name;
    private String email;
    private String website;
    private String phoneNumber;
    private String officeAddress;
}