package com.server.medicine_restock_cart.repositories;

import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface MedicineRestockCartRepository extends JpaRepository<MedicineRestockCart, UUID> {
  Optional<MedicineRestockCart> findByIdAndShop_Id(@Param("id") UUID id, @Param("shopId") Long shopId);

  long countByStatus_Name(String name);
}