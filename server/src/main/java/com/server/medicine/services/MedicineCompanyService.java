package com.server.medicine.services;

import com.server.medicine.dtos.MedicineCompanyAddRequest;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.exceptions.DuplicateMedicineCompanyException;
import com.server.medicine.mappers.MedicineCompanyMapper;
import com.server.medicine.repositories.MedicineCompanyRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Optional;

@RequiredArgsConstructor
@Service
public class MedicineCompanyService {

  private static final Logger log = LoggerFactory.getLogger(MedicineCompanyService.class);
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
}
