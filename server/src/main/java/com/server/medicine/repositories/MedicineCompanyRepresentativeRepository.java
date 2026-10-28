package com.server.medicine.repositories;

import com.server.medicine.entities.MedicineCompanyRepresentative;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.Optional;

@Repository
public interface MedicineCompanyRepresentativeRepository extends JpaRepository<MedicineCompanyRepresentative, Long> {
  Optional<MedicineCompanyRepresentative> findByEmailAndMedicineCompany_Id(String email, Long medicineCompanyId);

  @Query("SELECT m FROM MedicineCompanyRepresentative m JOIN m.shops s WHERE s.id = :shopId AND m.medicineCompany.id = :medicineCompanyId")
  Collection<MedicineCompanyRepresentative> findAllByShopIdAndMedicineCompanyId(
    @Param("shopId") long shopId,
    @Param("medicineCompanyId") long medicineCompanyId
  );
}