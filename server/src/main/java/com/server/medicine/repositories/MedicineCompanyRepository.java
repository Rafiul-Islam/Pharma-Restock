package com.server.medicine.repositories;

import com.server.medicine.entities.MedicineCompany;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicineCompanyRepository extends JpaRepository<MedicineCompany, Long> {
  boolean existsByNameAndWebsite(String name, String website);
}