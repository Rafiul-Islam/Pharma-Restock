package com.server.medicine_restock_cart.services;

import com.server.auth.services.AuthService;
import com.server.auth.services.UserService;
import com.server.medicine.entities.Medicine;
import com.server.medicine.services.MedicineService;
import com.server.medicine_restock_cart.dtos.AddItemListToMedicineRestockCartRequest;
import com.server.medicine_restock_cart.dtos.AddItemToMedicineRestockCartRequest;
import com.server.medicine_restock_cart.dtos.CreateMedicineRestockCartRequest;
import com.server.medicine_restock_cart.dtos.UpdateCartItemRequest;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import com.server.medicine_restock_cart.enums.MedicineRestockOrderStatus;
import com.server.medicine_restock_cart.exceptions.MedicineRestockCartNotFoundException;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import com.server.user.enums.Permission;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineRestockCartService {

  private final MedicineRestockCartRepository medicineRestockCartRepository;
  private final MedicineService medicineService;
  private final MedicineRestockCartMapper medicineRestockCartMapper;
  private final MedicineRestockOrderStatusService medicineRestockOrderStatusService;
  private final AuthService authService;
  private final UserService userService;

  public MedicineRestockCart findById(UUID medicineRestockCartId) {
    log.info("Fetching medicine restock cart by ID: {}", medicineRestockCartId);
    return medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Medicine restock cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException();
      });
  }

  public List<MedicineRestockCart> findAll() {
    log.info("Fetching all medicine restock carts");
    List<MedicineRestockCart> carts = medicineRestockCartRepository.findAll();
    log.info("Successfully fetched {} medicine restock cart(s)", carts.size());
    return carts;
  }

  @Transactional
  public MedicineRestockCart create(CreateMedicineRestockCartRequest request) {
    log.info("Creating a new medicine restock cart");
    MedicineRestockCart cart = new MedicineRestockCart();
    cart.setTitle(request.getTitle());
    cart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.DRAFT.name()));
    cart.setUpdatedBy(authService.getCurrentUser());
    MedicineRestockCart savedCart = medicineRestockCartRepository.save(cart);
    log.info("Successfully created medicine restock cart with ID: {}", savedCart.getId());
    return savedCart;
  }

  public MedicineRestockCart backToDraftCart(UUID medicineRestockCartId) {
    log.info("Attempting to sent back to draft status, medicine restock cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart medicineRestockCart = findById(medicineRestockCartId);
    if (!medicineRestockCart.getStatus().getName().equals(MedicineRestockOrderStatus.PENDING.name())){
      log.warn("Failed to sent back to draft, cart ID: {}. Invalid current status: {}", medicineRestockCartId, medicineRestockCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for sent back to draft");
    }
    medicineRestockCart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.DRAFT.name()));
    medicineRestockCart.setApprovedBy(authService.getCurrentUser());
    MedicineRestockCart updatedCart = medicineRestockCartRepository.save(medicineRestockCart);
    log.info("Successfully sent back to draft medicine restock cart with ID: {}", medicineRestockCartId);
    return updatedCart;
  }

  public MedicineRestockCart applyForApproveCart(UUID medicineRestockCartId) {
    log.info("Attempting to apply for approval medicine restock cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart medicineRestockCart = findById(medicineRestockCartId);
    if (!medicineRestockCart.getStatus().getName().equals(MedicineRestockOrderStatus.DRAFT.name())){
      log.warn("Failed to sent for approval cart ID: {}. Invalid current status: {}", medicineRestockCartId, medicineRestockCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for getting apply for approval");
    }
    medicineRestockCart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.PENDING.name()));
    medicineRestockCart.setApprovedBy(authService.getCurrentUser());
    MedicineRestockCart updatedCart = medicineRestockCartRepository.save(medicineRestockCart);
    log.info("Successfully apply for approval medicine restock cart with ID: {}", medicineRestockCartId);
    return updatedCart;
  }

  public MedicineRestockCart approveCart(UUID medicineRestockCartId) {
    log.info("Attempting to approve medicine restock cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart medicineRestockCart = findById(medicineRestockCartId);
    if (!medicineRestockCart.getStatus().getName().equals(MedicineRestockOrderStatus.PENDING.name())){
      log.warn("Failed to approve cart ID: {}. Invalid current status: {}", medicineRestockCartId, medicineRestockCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for getting approved");
    }
    medicineRestockCart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.APPROVED.name()));
    medicineRestockCart.setApprovedBy(authService.getCurrentUser());
    MedicineRestockCart updatedCart = medicineRestockCartRepository.save(medicineRestockCart);
    log.info("Successfully approved medicine restock cart with ID: {}", medicineRestockCartId);
    return updatedCart;
  }

  public void deleteCartById(UUID medicineRestockCartId) {
    MedicineRestockCart medicineRestockCart = findById(medicineRestockCartId);
    medicineRestockCartRepository.delete(medicineRestockCart);
  }

  public MedicineRestockCartItem addCartItem(UUID medicineRestockCartId, AddItemToMedicineRestockCartRequest request) {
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

    if (
      !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DRAFT.name()) &&
        !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.APPROVED.name()) &&
        !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DELIVERED.name()) &&
        !authService.getCurrentUser().hasPermission(userService.getPermissionsByName(Permission.SHOP_ORDER_APPROVE))
    ){
      log.warn("Failed to add cart ID: {}. Invalid current status: {}", medicineRestockCartId, existingCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for adding item");
    }



    Medicine medicine = medicineService.getById(request.getMedicineId())
      .orElseThrow(() -> {
        log.warn("Failed to add item. Medicine not found with ID: {}", request.getMedicineId());
        return new IllegalArgumentException("Medicine not found");
      });

    MedicineRestockCartItem medicineRestockCartItem = existingCart.addCartItem(medicine, request.getQuantity());
    medicineRestockCartItem.setUpdatedBy(authService.getCurrentUser());
    medicineRestockCartRepository.save(existingCart);
    log.info("Successfully added item to cart ID: {}", medicineRestockCartId);

    return medicineRestockCartItem;
  }

  public List<MedicineRestockCartItem> addCartItems(
    UUID medicineRestockCartId,
    AddItemListToMedicineRestockCartRequest request
  ) {
    log.info(
      "Adding {} items to cart ID: {}",
      request.getMedicines().size(),
      medicineRestockCartId
    );

    MedicineRestockCart existingCart = medicineRestockCartRepository
      .findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn(
          "Failed to add items. Cart not found with ID: {}",
          medicineRestockCartId
        );
        return new MedicineRestockCartNotFoundException();
      });

    String status = existingCart.getStatus().getName();

    if (
      !status.equals(MedicineRestockOrderStatus.DRAFT.name()) &&
        !status.equals(MedicineRestockOrderStatus.APPROVED.name()) &&
        !status.equals(MedicineRestockOrderStatus.DELIVERED.name()) &&
        !authService.getCurrentUser().hasPermission(
          userService.getPermissionsByName(Permission.SHOP_ORDER_APPROVE)
        )
    ) {
      log.warn(
        "Failed to add items to cart ID: {}. Invalid current status: {}",
        medicineRestockCartId,
        status
      );
      throw new IllegalArgumentException("Invalid Cart for adding items");
    }

    List<MedicineRestockCartItem> cartItems = new ArrayList<>();

    for (AddItemToMedicineRestockCartRequest itemRequest : request.getMedicines()) {
      log.info(
        "Adding medicine ID: {} with quantity: {} to cart ID: {}",
        itemRequest.getMedicineId(),
        itemRequest.getQuantity(),
        medicineRestockCartId
      );

      Medicine medicine = medicineService
        .getById(itemRequest.getMedicineId())
        .orElseThrow(() -> {
          log.warn(
            "Failed to add item. Medicine not found with ID: {}",
            itemRequest.getMedicineId()
          );
          return new IllegalArgumentException("Medicine not found");
        });

      MedicineRestockCartItem cartItem = existingCart.addCartItem(
        medicine,
        itemRequest.getQuantity()
      );

      cartItem.setUpdatedBy(authService.getCurrentUser());
      cartItems.add(cartItem);
    }

    medicineRestockCartRepository.save(existingCart);

    log.info(
      "Successfully added {} items to cart ID: {}",
      cartItems.size(),
      medicineRestockCartId
    );

    return cartItems;
  }

  public MedicineRestockCartItem updateCartItem(UUID medicineRestockCartId, Long medicineId, UpdateCartItemRequest request) {
    log.info("Updating cart item for cart ID: {} and medicine ID: {}", medicineRestockCartId, medicineId);

    MedicineRestockCart existingCart = medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to update cart item. Cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException("Cart not found");
      });

    if (
      !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DRAFT.name()) &&
      !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.APPROVED.name()) &&
      !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DELIVERED.name()) &&
       !authService.getCurrentUser().hasPermission(userService.getPermissionsByName(Permission.SHOP_ORDER_APPROVE))
    ){
      log.warn("Failed to update cart ID: {}. Invalid current status: {}", medicineRestockCartId, existingCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for updating item");
    }

    MedicineRestockCartItem cartItem = existingCart.getCartItem(medicineId);
    if (cartItem == null) {
      log.warn("Failed to update cart item. Cart item not found with ID: {}", medicineId);
      throw new IllegalArgumentException("Medicine in cart not found");
    }
    MedicineRestockCartItem updateEntity = medicineRestockCartMapper.toUpdateEntity(request, cartItem);
    updateEntity.setUpdatedBy(authService.getCurrentUser());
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

  public MedicineRestockCart clearCart(UUID medicineRestockCartId) {
    log.info("Attempting to clear cart with ID: {}", medicineRestockCartId);

    MedicineRestockCart existingCart = medicineRestockCartRepository.findById(medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to clear cart. Cart not found with ID: {}", medicineRestockCartId);
        return new RuntimeException("Cart not found");
      });

    if (
      !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DRAFT.name()) &&
        !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.APPROVED.name()) &&
        !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DELIVERED.name()) &&
        !authService.getCurrentUser().hasPermission(userService.getPermissionsByName(Permission.SHOP_ORDER_APPROVE))
    ){
      log.warn("Failed to clear cart ID: {}. Invalid current status: {}", medicineRestockCartId, existingCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for clear items");
    }

    existingCart.clearCart();
    medicineRestockCartRepository.save(existingCart);
    log.info("Successfully cleared cart with ID: {}", medicineRestockCartId);

    return existingCart;
  }
}
