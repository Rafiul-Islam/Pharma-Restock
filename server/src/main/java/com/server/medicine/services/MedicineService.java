package com.server.medicine.services;

import com.server.medicine.dtos.MedicineAddRequest;
import com.server.medicine.entities.Medicine;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.exceptions.DuplicateMedicineCompanyException;
import com.server.medicine.mappers.MedicineMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineService {

  private final com.server.medicine.repositories.MedicineRepository medicineRepository;
  private final MedicineMapper medicineMapper;
  private final MedicineCompanyService medicineCompanyService;

  public Medicine addMedicine(MedicineAddRequest request) {
    log.info(
      "Attempting to create new medicine: {}",
      request.getName()
    );
    boolean existsByNameAndPower = medicineRepository.existsByNameAndPower(request.getName(), request.getPower());

    if (existsByNameAndPower) {
      log.warn(
        "Failed to create medicine. Medicine with name '{}' and power '{}' already exists",
        request.getName(),
        request.getPower()
      );
      throw new DuplicateMedicineCompanyException();
    }

    Medicine medicineCompanyEntity = medicineMapper.toEntity(request);
    MedicineCompany existingCompany = medicineCompanyService.getById(request.getCompanyId()).orElseThrow(() -> new  IllegalArgumentException("Invalid Medicine Company"));
    existingCompany.addMedicine(medicineCompanyEntity);
    Medicine savedMedicineCompany = medicineRepository.save(medicineCompanyEntity);
    log.info(
      "Medicine created successfully with ID: {} and Name: '{}' and add to company ID {}",
      savedMedicineCompany.getId(),
      savedMedicineCompany.getName(),
      existingCompany.getId()
    );

    return savedMedicineCompany;
  }

  public List<Medicine> getAll() {
    return medicineRepository.findAllWithCompany();
  }
}