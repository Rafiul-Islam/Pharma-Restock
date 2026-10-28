package com.server.medicine.services;

import com.server.medicine.dtos.MedicineCompanyAddRequest;
import com.server.medicine.dtos.MedicineCompanyUpdateRequest;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.exceptions.DuplicateMedicineCompanyException;
import com.server.medicine.mappers.MedicineCompanyMapper;
import com.server.medicine.repositories.MedicineCompanyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineCompanyService {

  private final MedicineCompanyRepository medicineCompanyRepository;
  private final MedicineCompanyMapper medicineCompanyMapper;

  public MedicineCompany createCompany(MedicineCompanyAddRequest request) {
    log.info("Attempting to create new medicine company: {}", request.getName());
    boolean existsByNameAndWebsite = medicineCompanyRepository.existsByNameAndWebsite(request.getName(), request.getWebsite());

    if (existsByNameAndWebsite) {
      log.warn("Failed to create medicine company. Company with name '{}' and website '{}' already exists", request.getName(), request.getWebsite());
      throw new DuplicateMedicineCompanyException();
    }

    MedicineCompany medicineCompanyEntity = medicineCompanyMapper.toEntity(request);
    MedicineCompany savedMedicineCompany = medicineCompanyRepository.save(medicineCompanyEntity);
    log.info("Medicine company created successfully with ID: {} and Name: '{}'", savedMedicineCompany.getId(), savedMedicineCompany.getName());

    return savedMedicineCompany;
  }

  public Optional<MedicineCompany> getById(Long companyId) {
    return medicineCompanyRepository.findById(companyId);
  }

  public List<MedicineCompany> getAll() {
    return medicineCompanyRepository.findAll();
  }

  public MedicineCompany updateMedicineCompany(Long medicineId, MedicineCompanyUpdateRequest request) {
    log.info("Attempting to update medicine with ID: {}", medicineId);

    MedicineCompany existingMedicine = medicineCompanyRepository.findById(medicineId)
      .orElseThrow(() -> {
        log.warn("Failed to update: Medicine not found with ID: {}", medicineId);
        return new IllegalArgumentException("Medicine Not found");
      });

    MedicineCompany updatedMedicineEntity = medicineCompanyMapper.convertTo(request, existingMedicine);
    MedicineCompany updatedMedicine = medicineCompanyRepository.save(updatedMedicineEntity);

    log.info("Successfully updated medicine with ID: {}", medicineId);
    return updatedMedicine;
  }

  public void deleteMedicineCompany(Long medicineId) {
    log.info("Attempting to delete medicine with ID: {}", medicineId);

    MedicineCompany existingMedicine = medicineCompanyRepository.findById(medicineId)
      .orElseThrow(() -> {
        log.warn("Failed to delete: Medicine not found with ID: {}", medicineId);
        return new IllegalArgumentException("Medicine Not found");
      });

    medicineCompanyRepository.delete(existingMedicine);
  }

  public void saveUpdateEntity(MedicineCompany existingMedicineCompany) {
    medicineCompanyRepository.save(existingMedicineCompany);
  }
}
