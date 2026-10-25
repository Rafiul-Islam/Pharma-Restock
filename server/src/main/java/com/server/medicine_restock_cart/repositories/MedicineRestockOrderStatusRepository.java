package com.server.medicine_restock_cart.repositories;

import com.server.medicine_restock_cart.entities.MedicineRestockOrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MedicineRestockOrderStatusRepository extends JpaRepository<MedicineRestockOrderStatus, Integer> {
  Optional<MedicineRestockOrderStatus> findByName(String name);
}