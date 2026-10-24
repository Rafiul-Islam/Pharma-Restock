package com.server.medicine.repositories;

import com.server.medicine.entities.Medicine;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {
  boolean existsByNameAndPower(String name, Integer power);

  @EntityGraph(attributePaths = "company")
  @Query("select m from Medicine m")
  List<Medicine> findAllWithCompany();
}