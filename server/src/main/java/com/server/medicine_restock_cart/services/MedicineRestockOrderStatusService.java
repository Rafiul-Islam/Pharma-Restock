package com.server.medicine_restock_cart.services;

import com.server.medicine_restock_cart.entities.MedicineRestockOrderStatus;
import com.server.medicine_restock_cart.repositories.MedicineRestockOrderStatusRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineRestockOrderStatusService {
  private final MedicineRestockOrderStatusRepository medicineRestockOrderStatusRepository;

  public MedicineRestockOrderStatus getByName(String status) {
    log.info("Fetching medicine restock order status by name string: {}", status);

    com.server.medicine_restock_cart.enums.MedicineRestockOrderStatus sts;
    try {
      sts = com.server.medicine_restock_cart.enums.MedicineRestockOrderStatus.valueOf(status);
    } catch (Exception e) {
      log.warn("Invalid medicine restock order status string provided: {}", status);
      throw new IllegalArgumentException("Medicine Restock Order Status not found.");
    }

    MedicineRestockOrderStatus existingOrderStatus = medicineRestockOrderStatusRepository.findByName(sts.name())
      .orElseThrow(() -> {
        log.warn("Medicine restock order status not found in database for enum: {}", sts);
        return new IllegalArgumentException("Medicine Restock Order Status not found.");
      });

    log.info("Successfully fetched medicine restock order status for name: {}", status);
    return existingOrderStatus;
  }

  public MedicineRestockOrderStatus getById(Integer id) {
    log.info("Fetching medicine restock order status by ID: {}", id);

    MedicineRestockOrderStatus orderStatus = medicineRestockOrderStatusRepository.findById(id)
      .orElseThrow(() -> {
        log.warn("Medicine restock order status not found with ID: {}", id);
        return new IllegalArgumentException("Medicine Restock Order Status not found.");
      });

    log.info("Successfully fetched medicine restock order status with ID: {}", id);
    return orderStatus;
  }
}
