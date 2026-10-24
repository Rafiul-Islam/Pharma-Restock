package com.server.medicine_restock_cart.services;

import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@RequiredArgsConstructor
@Service
public class MedicineRestockCartService {

  private final MedicineRestockCartRepository medicineRestockCartRepository;

  public List<MedicineRestockCart> findAll() {
    return medicineRestockCartRepository.findAll();
  }

  public MedicineRestockCart save() {
    MedicineRestockCart cart = new MedicineRestockCart();
    return medicineRestockCartRepository.save(cart);
  }

  public MedicineRestockCart findById(UUID medicineRestockCartId) {
    return medicineRestockCartRepository.findById(medicineRestockCartId).orElseThrow(() -> new RuntimeException("Cart not found"));
  }
}
