package com.server.medicine_restock_cart.services;

import com.server.medicine.entities.Medicine;
import com.server.medicine.services.MedicineService;
import com.server.medicine_restock_cart.dtos.AddItemToMedicineRestockCartRequest;
import com.server.medicine_restock_cart.dtos.MedicineRestockCartItemDto;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@RequiredArgsConstructor
@Service
public class MedicineRestockCartService {

  private final MedicineRestockCartRepository medicineRestockCartRepository;
  private final MedicineService medicineService;
  private final MedicineRestockCartMapper medicineRestockCartMapper;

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

  public MedicineRestockCartItem addItemToCart(UUID medicineRestockCartId, AddItemToMedicineRestockCartRequest request) {
    MedicineRestockCart existingCart = medicineRestockCartRepository.findById(medicineRestockCartId).orElseThrow(() -> new RuntimeException("Cart not found"));
    Medicine medicine = medicineService.getById(request.getMedicineId()).orElseThrow(() -> new IllegalArgumentException("Medicine not found"));
    MedicineRestockCartItem medicineRestockCartItem = existingCart.addCartItem(medicine, request.getQuantity());
    medicineRestockCartRepository.save(existingCart);
    return medicineRestockCartItem;
  }
}
