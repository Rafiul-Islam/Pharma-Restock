package com.server.medicine_restock_cart.services;

import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@RequiredArgsConstructor
@Service
public class MedicineRestockCartService {

  private final MedicineRestockCartRepository medicineRestockCartRepository;

  public List<MedicineRestockCart> findAll() {
    return medicineRestockCartRepository.findAll();
  }
}
