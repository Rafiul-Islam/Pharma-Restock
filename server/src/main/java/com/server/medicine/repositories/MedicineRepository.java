package com.server.medicine.repositories;

import com.server.medicine.entities.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {
  boolean existsByNameAndPower(String name, Integer power);
}