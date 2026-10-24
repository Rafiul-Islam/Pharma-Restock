package com.server.medicine_restock_cart.repositories;

import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface MedicineRestockCartRepository extends JpaRepository<MedicineRestockCart, UUID> {
}