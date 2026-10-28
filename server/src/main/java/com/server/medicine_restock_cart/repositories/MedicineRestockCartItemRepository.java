package com.server.medicine_restock_cart.repositories;

import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MedicineRestockCartItemRepository extends JpaRepository<MedicineRestockCartItem, Long> {
  List<MedicineRestockCartItem> findAllByCart_IdAndMedicine_Company_Id(UUID cartId, Long medicineCompanyId);
}