package com.server.medicine.services;

import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.entities.MedicineCompanyRepresentative;
import com.server.medicine.repositories.MedicineCompanyRepresentativeRepository;
import com.server.shop.entities.Shop;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Optional;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineCompanyRepresentativeService {

  private final MedicineCompanyRepresentativeRepository medicineCompanyRepresentativeRepository;

  public Optional<MedicineCompanyRepresentative> getByRepresentativeEmailAndCompanyId(String representativeEmail, Long companyId) {
    return medicineCompanyRepresentativeRepository.findByEmailAndMedicineCompany_Id(representativeEmail, companyId);
  }

  public MedicineCompanyRepresentative saveUpdatedEntity(MedicineCompanyRepresentative existingRep) {
    return medicineCompanyRepresentativeRepository.save(existingRep);
  }

  public Collection<? extends MedicineCompanyRepresentative> getByRepresentativeByShopIdAndCompanyId(long shopId, long medicineCompanyId) {
    return medicineCompanyRepresentativeRepository.findAllByShopIdAndMedicineCompanyId(shopId, medicineCompanyId);
  }
}
