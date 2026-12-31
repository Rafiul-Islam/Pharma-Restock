package com.server.medicine_restock_cart.services;

import com.server.auth.services.AuthService;
import com.server.user.services.UserService;
import com.server.medicine.entities.Medicine;
import com.server.medicine.entities.MedicineCompanyRepresentative;
import com.server.medicine.services.MedicineCompanyRepresentativeService;
import com.server.medicine.services.MedicineService;
import com.server.medicine_restock_cart.dtos.*;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import com.server.medicine_restock_cart.enums.MedicineRestockOrderStatus;
import com.server.medicine_restock_cart.exceptions.MedicineRestockCartNotFoundException;
import com.server.medicine_restock_cart.mappers.MedicineRestockCartMapper;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartItemRepository;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import com.server.shop.dtos.ShopDto;
import com.server.shop.entities.Shop;
import com.server.shop.mappers.ShopMapper;
import com.server.shop.services.ShopService;
import com.server.user.entities.User;
import com.server.user.enums.Permission;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@RequiredArgsConstructor
@Service
public class MedicineRestockCartService {
  private final MedicineRestockCartRepository medicineRestockCartRepository;
  private final MedicineService medicineService;
  private final MedicineRestockOrderStatusService medicineRestockOrderStatusService;
  private final AuthService authService;
  private final UserService userService;
  private final ShopService shopService;
  private final MedicineRestockCartItemRepository medicineRestockCartItemRepository;
  private final MedicineCompanyRepresentativeService medicineCompanyRepresentativeService;
  private final MedicineRestockCartMapper medicineRestockCartMapper;
  private final ShopMapper shopMapper;
  private final RestockOrderEmailService restockOrderEmailService;

  public MedicineRestockCart findById(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Fetching medicine restock cart by ID: {}", medicineRestockCartId);
    return medicineRestockCartRepository.findByIdAndShop_Id(medicineRestockCartId, shopId)
      .orElseThrow(() -> {
        log.warn("Medicine restock cart not found with ID: {}", medicineRestockCartId);
        return new MedicineRestockCartNotFoundException();
      });
  }

  public Set<MedicineRestockCart> findAll(Long shopId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Fetching all medicine restock carts");
    Shop existingShop = shopService.getById(shopId).orElseThrow(() -> {
      log.info("");
      return new IllegalArgumentException("Invalid shop id");
    });
    return existingShop.getMedicineRestockCarts();
  }

  @Transactional
  public MedicineRestockCart create(Long shopId, CreateMedicineRestockCartRequest request) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Creating a new medicine restock cart");
    MedicineRestockCart cart = new MedicineRestockCart();
    cart.setTitle(request.getTitle());
    cart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.DRAFT.name()));
    cart.setUpdatedBy(authService.getCurrentUser());

    Shop existingShop = shopService.getById(shopId).orElseThrow(() -> {
      log.info("Shop not found with Id {}", shopId);
      return new IllegalArgumentException("Invalid Shop Id");
    });
    cart.setShop(existingShop);

    MedicineRestockCart savedCart = medicineRestockCartRepository.save(cart);
    log.info("Successfully created medicine restock cart with ID: {}", savedCart.getId());
    return savedCart;
  }

  public MedicineRestockCart backToDraftCart(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Attempting to sent back to draft status, medicine restock cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart medicineRestockCart = getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to sent back to draft status. Cart not found with ID: {}", medicineRestockCartId);
        return new RuntimeException("Cart not found");
      });
    if (!medicineRestockCart.getStatus().getName().equals(MedicineRestockOrderStatus.PENDING.name())) {
      log.warn("Failed to sent back to draft, cart ID: {}. Invalid current status: {}", medicineRestockCartId, medicineRestockCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for sent back to draft");
    }
    medicineRestockCart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.DRAFT.name()));
    medicineRestockCart.setApprovedBy(authService.getCurrentUser());
    MedicineRestockCart updatedCart = medicineRestockCartRepository.save(medicineRestockCart);
    log.info("Successfully sent back to draft medicine restock cart with ID: {}", medicineRestockCartId);
    return updatedCart;
  }

  public MedicineRestockCart applyForApproveCart(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Attempting to apply for approval medicine restock cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart medicineRestockCart = getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to apply for approval medicine restock cart. Cart not found with ID: {}", medicineRestockCartId);
        return new RuntimeException("Cart not found");
      });
    if (!medicineRestockCart.getStatus().getName().equals(MedicineRestockOrderStatus.DRAFT.name())) {
      log.warn("Failed to sent for approval cart ID: {}. Invalid current status: {}", medicineRestockCartId, medicineRestockCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for getting apply for approval");
    }
    medicineRestockCart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.PENDING.name()));
    medicineRestockCart.setApprovedBy(authService.getCurrentUser());
    MedicineRestockCart updatedCart = medicineRestockCartRepository.save(medicineRestockCart);
    log.info("Successfully apply for approval medicine restock cart with ID: {}", medicineRestockCartId);
    return updatedCart;
  }

  public MedicineRestockCart approveCart(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Attempting to approve medicine restock cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart medicineRestockCart = getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to approve medicine restock cart. Cart not found with ID: {}", medicineRestockCartId);
        return new RuntimeException("Cart not found");
      });
    if (!medicineRestockCart.getStatus().getName().equals(MedicineRestockOrderStatus.PENDING.name())) {
      log.warn("Failed to approve cart ID: {}. Invalid current status: {}", medicineRestockCartId, medicineRestockCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for getting approved");
    }
    medicineRestockCart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.APPROVED.name()));
    medicineRestockCart.setApprovedBy(authService.getCurrentUser());
    MedicineRestockCart updatedCart = medicineRestockCartRepository.save(medicineRestockCart);
    log.info("Successfully approved medicine restock cart with ID: {}", medicineRestockCartId);
    return updatedCart;
  }

  public void deleteCartById(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    MedicineRestockCart medicineRestockCart = getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to delete cart. Cart not found with ID: {}", medicineRestockCartId);
        return new RuntimeException("Cart not found");
      });
    medicineRestockCartRepository.delete(medicineRestockCart);
  }

  public List<MedicineRestockCartItem> addItemsToCart(
    Long shopId,
    UUID medicineRestockCartId,
    AddItemListToMedicineRestockCartRequest request
  ) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Starting cart sync for cart ID: {} with {} requested items", medicineRestockCartId, request.getMedicines().size());
    MedicineRestockCart cart = getByShopIdAndCartId(shopId, medicineRestockCartId).orElseThrow(() -> {
      log.warn("Cart not found with ID: {}", medicineRestockCartId);
      return new MedicineRestockCartNotFoundException();
    });

    String status = cart.getStatus().getName();
    log.debug("Cart ID: {} current status: {}", medicineRestockCartId, status);

    if (
      status.equals(MedicineRestockOrderStatus.APPROVED.name()) ||
      status.equals(MedicineRestockOrderStatus.DELIVERED.name())
    ) {
      log.warn("Cart sync rejected for cart ID: {} due to invalid status: {}", medicineRestockCartId, status);
      throw new IllegalArgumentException("Invalid Cart for updating items");
    }

    Set<Long> requestedMedicineIds = request.getMedicines().stream()
      .map(AddItemToMedicineRestockCartRequest::getMedicineId)
      .collect(Collectors.toSet());

    int initialItemCount = cart.getCartItems().size();

    boolean itemsRemoved = cart.getCartItems().removeIf(item -> !requestedMedicineIds.contains(item.getMedicine().getId()));

    if (itemsRemoved) {
      log.info("Removed items not present in request from cart ID: {}", medicineRestockCartId);
    }

    for (AddItemToMedicineRestockCartRequest itemRequest : request.getMedicines()) {
      log.debug(
        "Processing medicine ID: {} with requested quantity: {} for cart ID: {}",
        itemRequest.getMedicineId(),
        itemRequest.getQuantity(),
        medicineRestockCartId
      );

      Medicine medicine = medicineService.getById(itemRequest.getMedicineId()).orElseThrow(() -> {
        log.warn("Medicine not found with ID: {} while syncing cart ID: {}", itemRequest.getMedicineId(), medicineRestockCartId);
        return new IllegalArgumentException("Medicine not found");
      });

      MedicineRestockCartItem existingItem = cart.getCartItems().stream()
        .filter(item -> item.getMedicine().getId().equals(itemRequest.getMedicineId()))
        .findFirst()
        .orElse(null);

      if (existingItem != null) {
        Integer oldQuantity = existingItem.getQuantity();
        existingItem.setQuantity(itemRequest.getQuantity());
        existingItem.setUpdatedBy(currentUser);

        log.info("Updated medicine ID: {} quantity from {} to {} in cart ID: {}", itemRequest.getMedicineId(), oldQuantity, itemRequest.getQuantity(), medicineRestockCartId);
      } else {
        MedicineRestockCartItem newItem = cart.addCartItem(medicine, itemRequest.getQuantity());
        newItem.setUpdatedBy(currentUser);

        log.info("Added medicine ID: {} with quantity: {} to cart ID: {}", itemRequest.getMedicineId(), itemRequest.getQuantity(), medicineRestockCartId);
      }
    }

    medicineRestockCartRepository.save(cart);

    int finalItemCount = cart.getCartItems().size();

    log.info(
      "Successfully synced cart ID: {}. Initial items: {}, requested items: {}, final items: {}",
      medicineRestockCartId,
      initialItemCount,
      request.getMedicines().size(),
      finalItemCount
    );

    return new ArrayList<>(cart.getCartItems());
  }

  public MedicineRestockCart clearCart(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("Attempting to clear cart with ID: {}", medicineRestockCartId);
    MedicineRestockCart existingCart = getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Failed to clear cart. Cart not found with ID: {}", medicineRestockCartId);
        return new RuntimeException("Cart not found");
      });

    if (
      !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DRAFT.name()) &&
        !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.APPROVED.name()) &&
        !existingCart.getStatus().getName().equals(MedicineRestockOrderStatus.DELIVERED.name()) &&
        !authService.getCurrentUser().hasPermission(userService.getPermissionByName(Permission.SHOP_ORDER_APPROVE))
    ) {
      log.warn("Failed to clear cart ID: {}. Invalid current status: {}", medicineRestockCartId, existingCart.getStatus().getName());
      throw new IllegalArgumentException("Invalid Cart for clear items");
    }

    existingCart.clearCart();
    medicineRestockCartRepository.save(existingCart);
    log.info("Successfully cleared cart with ID: {}", medicineRestockCartId);

    return existingCart;
  }

  @Transactional
  public CartDeliveryResponse deliverCartOrderToRepresentative(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    shopService.validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    log.info("User ID: {} starting cart order delivery to representative for Shop ID: {}, Cart ID: {}", currentUser.getId(), shopId, medicineRestockCartId);

    Shop shop = shopService.getById(shopId).orElseThrow(() -> {
      log.warn("Shop not found with ID {} for User ID {}", shopId, currentUser.getId());
      return new IllegalArgumentException("Shop not found with ID: " + shopId);
    });
    ShopDto shopDto = shopMapper.toDto(shop);

    MedicineRestockCart cart = getByShopIdAndCartId(shopId, medicineRestockCartId).orElseThrow(() -> {
      log.warn("Cart delivery failed: Cart not found with ID: {} for Shop ID: {} by User ID: {}", medicineRestockCartId, shopId, currentUser.getId());
      return new MedicineRestockCartNotFoundException();
    });

    String status = cart.getStatus().getName();
    log.debug("Cart ID: {} current status: {}", medicineRestockCartId, status);

    if (!status.equals(MedicineRestockOrderStatus.APPROVED.name())) {
      log.warn("Cart delivery rejected for Cart ID: {} (Shop ID: {}) due to invalid status: {}. Expected status: {}", medicineRestockCartId, shopId, status, MedicineRestockOrderStatus.APPROVED.name());
      throw new IllegalArgumentException("Invalid Cart for delivery processing");
    }

    Set<MedicineCompanyRepresentative> cartCompanyRepresentatives = shopService.getCartItemsCompanyRepresentatives(shopId, medicineRestockCartId);
    log.debug("Found {} company representatives for Cart ID: {}", cartCompanyRepresentatives.size(), medicineRestockCartId);

    Map<String, List<MedicineRestockCartItemDto>> cartCompanyItemsMap = new HashMap<>();

    for (MedicineCompanyRepresentative r : cartCompanyRepresentatives) {
      Long companyId = r.getMedicineCompany().getId();
      String companyName = r.getMedicineCompany().getName();

      MedicineCompanyRepresentative shopCompanyRepresentative = medicineCompanyRepresentativeService.getByRepresentativeByShopIdAndCompanyId(shopId, companyId);

      if (shopCompanyRepresentative == null
        || shopCompanyRepresentative.getEmail() == null
        || shopCompanyRepresentative.getEmail().trim().isEmpty()) {

        log.warn("Cart delivery aborted: Representative email missing for Company '{}' (ID: {}) in Shop ID: {}", companyName, companyId, shopId);
        throw new IllegalArgumentException(String.format("Please add a representative for '%s' before delivering the order.", companyName));
      }

      String representativeEmail = shopCompanyRepresentative.getEmail().trim();

      List<MedicineRestockCartItem> cartCompanyItems = medicineRestockCartItemRepository.findAllByCart_IdAndMedicine_Company_Id(medicineRestockCartId, companyId);
      List<MedicineRestockCartItemDto> cartItemDtoList = medicineRestockCartMapper.toCartItemDtoList(cartCompanyItems);

      cartCompanyItemsMap.put(representativeEmail, cartItemDtoList);

      log.debug("Mapped {} items for representative email: {} (Company ID: {}) for Cart ID: {}", cartItemDtoList.size(), representativeEmail, companyId, medicineRestockCartId);
    }

    log.info("Successfully prepared delivery data with Shop ID: {} for {} company representatives for Cart ID: {} by User ID: {}",
      shopId, cartCompanyItemsMap.size(), medicineRestockCartId, currentUser.getId());

    try {
      restockOrderEmailService.sendEmail(shopDto, cartCompanyItemsMap);
      cart.setStatus(medicineRestockOrderStatusService.getByName(MedicineRestockOrderStatus.DELIVERED.name()));
      medicineRestockCartRepository.save(cart);
    } catch (IOException e) {
      log.error("Failed to send restock order email for Cart ID: {}", medicineRestockCartId, e);
      throw new RuntimeException("Failed to send order delivery emails", e);
    }

    return new CartDeliveryResponse(shopDto, cartCompanyItemsMap);
  }

  public Optional<MedicineRestockCart> getByShopIdAndCartId(Long shopId, UUID medicineRestockCartId) {
    return medicineRestockCartRepository.findByIdAndShop_Id(medicineRestockCartId, shopId);
  }
}
