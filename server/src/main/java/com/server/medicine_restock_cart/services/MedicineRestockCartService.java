package com.server.medicine_restock_cart.services;

import com.server.medicine.entities.Medicine;
import com.server.medicine.services.MedicineService;
import com.server.medicine_restock_cart.dtos.AddItemToMedicineRestockCartRequest;
import com.server.medicine_restock_cart.dtos.UpdateCartItemRequest;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import com.server.medicine_restock_cart.exceptions.MedicineRestockCartNotFoundException;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineRestockCartService {

  private final MedicineRestockCartRepository medicineRestockCartRepository;
  private final MedicineService medicineService;
  private final MedicineRestockCartMapper medicineRestockCartMapper;

  public List<MedicineRestockCart> findAll() {
    log.info("Fetching all medicine restock carts");
    List<MedicineRestockCart> carts = medicineRestockCartRepository.findAll();
    log.info("Successfully fetched {} medicine restock cart(s)", carts.size());
    return carts;
  }

  public MedicineRestockCart save() {
    log.info("Creating a new medicine restock cart");
    MedicineRestockCart cart = new MedicineRestockCart();
    MedicineRestockCart savedCart = medicineRestockCartRepository.save(cart);
    log.info("Successfully created medicine restock cart with ID: {}", savedCart.getId());
    return savedCart;
  }

  public MedicineRestockCart findById(UUID medicineRestockCartId) {
    log.info("Fetching medicine restock cart by ID: {}", medicineRestockCartId);
    return medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Medicine restock cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException();
      });
  }

  public MedicineRestockCartItem addItemToCart(UUID medicineRestockCartId, AddItemToMedicineRestockCartRequest request) {
    log.info(
      "Adding item to cart ID: {} for medicine ID: {} with quantity: {}",
      medicineRestockCartId,
      request.getMedicineId(),
      request.getQuantity()
    );

    MedicineRestockCart existingCart = medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to add item. Cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException();
      });

    Medicine medicine = medicineService.getById(request.getMedicineId())
      .orElseThrow(() -> {
        log.warn("Failed to add item. Medicine not found with ID: {}", request.getMedicineId());
        return new IllegalArgumentException("Medicine not found");
      });

    MedicineRestockCartItem medicineRestockCartItem = existingCart.addCartItem(medicine, request.getQuantity());
    medicineRestockCartRepository.save(existingCart);
    log.info("Successfully added item to cart ID: {}", medicineRestockCartId);

    return medicineRestockCartItem;
  }

  public MedicineRestockCartItem updateCartItem(UUID medicineRestockCartId, Long medicineId, UpdateCartItemRequest request) {
    log.info("Updating cart item for cart ID: {} and medicine ID: {}", medicineRestockCartId, medicineId);

    MedicineRestockCart existingCart = medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to update cart item. Cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException("Cart not found");
      });

    MedicineRestockCartItem cartItem = existingCart.getCartItem(medicineId);
    if (cartItem == null) {
      log.warn("Failed to update cart item. Cart item not found with ID: {}", medicineId);
      throw new IllegalArgumentException("Medicine in cart not found");
    }
    MedicineRestockCartItem updateEntity = medicineRestockCartMapper.toUpdateEntity(request, cartItem);
    medicineRestockCartRepository.save(existingCart);
    log.info("Successfully updated cart item for cart ID: {} and medicine ID: {}", medicineRestockCartId, medicineId);

    return updateEntity;
  }

  public void deleteCartItem(UUID medicineRestockCartId, Long medicineId) {
    log.info("Attempting to delete cart item with medicine ID: {} from cart ID: {}", medicineId, medicineRestockCartId);

    MedicineRestockCart existingCart = medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to delete cart item. Cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException("Cart not found");
      });

    MedicineRestockCartItem cartItem = existingCart.getCartItem(medicineId);
    if (cartItem == null) {
      log.warn("Failed to delete cart item. Cart item not found with ID: {}", medicineId);
      throw new IllegalArgumentException("Medicine in cart not found");
    }

    existingCart.removeItem(cartItem);
    medicineRestockCartRepository.save(existingCart);
    log.info("Successfully deleted cart item with medicine ID: {} from cart ID: {}", medicineId, medicineRestockCartId);
  }
}
