package com.server.shop.services;

import com.server.auth.services.AuthService;
import com.server.auth.services.SignupEmailService;
import com.server.user.services.UserService;
import com.server.common.enums.ApiMessage;
import com.server.auth.exceptions.AuthorizationException;
import com.server.common.exceptions.NotFoundException;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.entities.MedicineCompanyRepresentative;
import com.server.medicine.services.MedicineCompanyRepresentativeService;
import com.server.medicine.services.MedicineCompanyService;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.services.MedicineRestockCartService;
import com.server.shop.dtos.RepresentativeAddRequest;
import com.server.shop.dtos.ShopEmployeeAddRequest;
import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.entities.Shop;
import com.server.shop.mappers.ShopMapper;
import com.server.shop.repositories.ShopRepository;
import com.server.user.entities.User;
import com.server.user.enums.Role;
import com.server.user.mappers.UserMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
public class ShopService {
  private final ShopRepository shopRepository;
  private final AuthService authService;
  private final ShopMapper shopMapper;
  private final UserService userService;
  private final UserMapper userMapper;
  private final PasswordEncoder passwordEncoder;
  private final SignupEmailService signupEmailService;
  private final MedicineCompanyService medicineCompanyService;
  private final MedicineCompanyRepresentativeService medicineCompanyRepresentativeService;
  private final MedicineRestockCartService medicineRestockCartService;

  public ShopService(
    ShopRepository shopRepository,
    AuthService authService,
    ShopMapper shopMapper,
    UserService userService,
    UserMapper userMapper,
    PasswordEncoder passwordEncoder,
    SignupEmailService signupEmailService,
    MedicineCompanyService medicineCompanyService,
    MedicineCompanyRepresentativeService medicineCompanyRepresentativeService,
    @Lazy
    MedicineRestockCartService medicineRestockCartService) {
    this.shopRepository = shopRepository;
    this.authService = authService;
    this.shopMapper = shopMapper;
    this.userService = userService;
    this.userMapper = userMapper;
    this.passwordEncoder = passwordEncoder;
    this.signupEmailService = signupEmailService;
    this.medicineCompanyService = medicineCompanyService;
    this.medicineCompanyRepresentativeService = medicineCompanyRepresentativeService;
    this.medicineRestockCartService = medicineRestockCartService;
  }

  public List<Shop> getAllShops() {
      return shopRepository.findAll();
  }

  public Set<Shop> getOwnShops() {
    User currentUser = authService.getCurrentUser();

    log.info("Fetching shops for user ID: {}", currentUser.getId());
    Set<Shop> shops = currentUser.getShops();
    log.info("Successfully retrieved {} shops for user ID: {}", shops != null ? shops.size() : 0, currentUser.getId());

    return shops;
  }

  public Shop createShop(ShopCreateRequest request) {
    User currentUser = authService.getCurrentUser();
    log.info("Creating shop '{}' for user ID: {}", request.getName(), currentUser.getId());

    Shop shopEntity = shopMapper.toEntity(request);
    shopEntity.addEmployee(currentUser);
    shopEntity.setCreatedBy(currentUser.getId());

    Shop savedShop = shopRepository.save(shopEntity);
    log.info("Successfully created shop ID: {} with name: '{}' by user ID: {}", savedShop.getId(), savedShop.getName(), currentUser.getId());

    return savedShop;
  }

  @Transactional
  public void addShopEmployee(Long shopId, ShopEmployeeAddRequest request) {
    User currentUser = authService.getCurrentUser();
    validateShopEmployeeCreationAuthorization(currentUser, shopId, request.getRole().name());

    Shop existingShop = shopRepository.findById(shopId).orElseThrow(() -> new NotFoundException("Shop not found"));

    String email = request.getEmail();
    userService.getUserByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.AUTH_USER_EMAIL_DUPLICATION_MESSAGE.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    var role = userService.getRoleByName(Role.valueOf(request.getRole().name()));
    var rolePermissions = role.getPermissions();
    user.addRole(role);
    user.addPermissions(rolePermissions);
    user.setAddedBy(currentUser.getId());
    existingShop.addEmployee(user);
    userService.saveUser(user);

    try {
      signupEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }

  }

  public Set<User> getShopEmployees(Long shopId) {
    User currentUser = authService.getCurrentUser();
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    Shop existingShop = shopRepository.findById(shopId).orElseThrow(() -> new NotFoundException("Shop not found"));
    Set<User> shopEmployees = existingShop.getUsers();

    com.server.user.entities.Role shopOwnerRole = userService.getRoleByName(Role.SHOP_OWNER);

    if (!currentUser.hasRole(shopOwnerRole)) {
      return shopEmployees.stream().
        filter(emp -> !emp.hasRole(shopOwnerRole))
        .collect(Collectors.toSet());
    }

    return shopEmployees;
  }

  public Set<MedicineCompanyRepresentative> getShopRepresentatives(Long shopId) {
    User currentUser = authService.getCurrentUser();
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    Shop existingShop = shopRepository.findById(shopId)
      .orElseThrow(() -> {
        log.warn("Shop not found with ID {} for User ID {}", shopId, currentUser.getId());
        return new IllegalArgumentException("Shop not found with ID: " + shopId);
      });

    return existingShop.getCompanyRepresentatives();
  }

  @Transactional
  public MedicineCompanyRepresentative setShopMedicineCompanyRepresentative(Long shopId, Long companyId, RepresentativeAddRequest request) {
    User currentUser = authService.getCurrentUser();
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    Shop existingShop = shopRepository.findById(shopId)
      .orElseThrow(() -> {
        log.warn("Shop not found with ID {} for User ID {}", shopId, currentUser.getId());
        return new IllegalArgumentException("Shop not found with ID: " + shopId);
      });

    MedicineCompany existingMedicineCompany = medicineCompanyService.getById(companyId)
      .orElseThrow(() -> {
        log.warn("Medicine company not found with ID {} (Shop ID: {}, User ID: {})",
          companyId, shopId, currentUser.getId());
        return new IllegalArgumentException("Medicine company not found with ID: " + companyId);
      });

    existingShop.getCompanyRepresentatives().removeIf(rep -> rep.getMedicineCompany().getId().equals(companyId));

    MedicineCompanyRepresentative existingRepresentative = medicineCompanyRepresentativeService
      .getByRepresentativeEmailAndCompanyId(request.getEmail(), companyId)
      .orElse(null);

    if (existingRepresentative == null) {
      existingRepresentative = MedicineCompanyRepresentative.builder()
        .name(request.getName())
        .email(request.getEmail())
        .phone(request.getPhone())
        .medicineCompany(existingMedicineCompany)
        .updatedBy(currentUser)
        .build();

      existingMedicineCompany.addRepresentative(existingRepresentative);

      log.info("Created new medicine company representative '{}' (Email: {}) for Company ID: {} by User ID: {}",
        request.getName(), request.getEmail(), companyId, currentUser.getId());
    } else {
      existingRepresentative.setName(request.getName());
      existingRepresentative.setEmail(request.getEmail());
      existingRepresentative.setPhone(request.getPhone());
      existingRepresentative.setUpdatedBy(currentUser);

      log.info(
        "Updated existing medicine company representative ID {} (Email: {}) for Company ID: {} by User ID: {}",
        existingRepresentative.getId(),
        request.getEmail(),
        companyId,
        currentUser.getId());
    }

    existingShop.setCompanyRepresentative(existingRepresentative);

    MedicineCompanyRepresentative savedRepresentative = medicineCompanyRepresentativeService.saveUpdatedEntity(existingRepresentative);

    log.info(
      "Successfully set representative ID {} for Shop ID {} and Company ID {} by User ID {}",
      savedRepresentative.getId(),
      shopId,
      companyId,
      currentUser.getId()
    );

    return savedRepresentative;
  }

  @Transactional
  public Set<MedicineCompanyRepresentative> getCartItemsCompanyRepresentatives(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    MedicineRestockCart medicineRestockCart = medicineRestockCartService.getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Restock cart not found with ID {} for User ID {}", medicineRestockCartId, currentUser.getId());
        return new IllegalArgumentException("Order Not Found");
      });

    List<MedicineCompany> cartItemsMedicineCompanies = medicineRestockCart.getCartItems().stream()
      .map(item -> item.getMedicine().getCompany())
      .distinct()
      .toList();

    Set<MedicineCompanyRepresentative> companyRepresentatives = new HashSet<>();
    for (MedicineCompany medicineCompany : cartItemsMedicineCompanies) {
      MedicineCompanyRepresentative representative = medicineCompanyRepresentativeService.getByRepresentativeByShopIdAndCompanyId(shopId, medicineCompany.getId());
      if (representative == null) {
        RepresentativeAddRequest newRepresentative = new RepresentativeAddRequest();
        newRepresentative.setName("");
        newRepresentative.setEmail("");
        newRepresentative.setPhone("");
        MedicineCompanyRepresentative savedRepresentative = setShopMedicineCompanyRepresentative(shopId, medicineCompany.getId(), newRepresentative);
        companyRepresentatives.add(savedRepresentative);
      } else {
        companyRepresentatives.add(representative);
      }
    }

    return companyRepresentatives;
  }

  public List<MedicineCompany> getCartItemsCompanies(Long shopId, UUID medicineRestockCartId) {
    User currentUser = authService.getCurrentUser();
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    MedicineRestockCart medicineRestockCart = medicineRestockCartService.getByShopIdAndCartId(shopId, medicineRestockCartId)
      .orElseThrow(() -> {
        log.warn("Restock cart not found with ID {} for User ID {}", medicineRestockCartId, currentUser.getId());
        return new IllegalArgumentException("Order Not Found");
      });

    return medicineRestockCart.getCartItems().stream()
      .map(item -> item.getMedicine().getCompany())
      .distinct()
      .toList();
  }

  public Optional<Shop> getById(Long shopId) {
    return shopRepository.findById(shopId);
  }

  private void validateShopEmployeeCreationAuthorization(User currentUser, Long shopId, String roleOfAddedEmployee) {
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    com.server.user.entities.Role shopOwnerRole = userService.getRoleByName(Role.SHOP_OWNER);
    if (roleOfAddedEmployee.equals(Role.SHOP_OWNER.name()) && !currentUser.hasRole(shopOwnerRole)) {
      log.warn("User Id {} not a SHOP OWNER try to add SHOP OWNER to Shop Id {}.", currentUser.getId(), shopId);
      throw new AuthorizationException();
    }

    if (roleOfAddedEmployee.equals(Role.SHOP_MANAGER.name()) && !currentUser.hasRole(shopOwnerRole)) {
      log.warn("User Id {} not a SHOP OWNER try to add SHOP MANAGER to Shop Id {}.", currentUser.getId(), shopId);
      throw new AuthorizationException();
    }
  }

  public void validateDoesCurrentUserBelongsToTheShop(User currentUser, Long shopId) {
    currentUser.getShops().stream()
      .filter(shop -> shop.getId().equals(shopId))
      .findAny()
      .orElseThrow(() -> {
        log.warn("User Id {} try to add employee to Shop Id {}. Which is not his/her shop", currentUser.getId(), shopId);
        return new AuthorizationException();
      });
  }

  @Transactional
  public void deleteShop(Long shopId) {
    User currentUser = authService.getCurrentUser();
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);
    Shop targetShop = shopRepository.findById(shopId)
            .orElseThrow(() -> {
              log.warn("Shop not found with ID {} for", shopId);
              return new IllegalArgumentException("Shop Not Found");
            });
    targetShop.removeEmployee(currentUser);
    shopRepository.delete(targetShop);
  }

  @Transactional
  public void removeShopEmployee(Long shopId, Long employeeId) {
    User currentUser = authService.getCurrentUser();

    log.info("User ID: {} attempting to remove employee ID: {} from Shop ID: {}", currentUser.getId(), employeeId, shopId);

    User employee = userService.getUserById(employeeId).orElseThrow(() -> {
      log.warn("Employee removal failed: User/Employee not found with ID: {} by User ID: {}", employeeId, currentUser.getId());
      return new NotFoundException("Employee not found with ID: " + employeeId);
    });

    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);
    validateDoesCurrentUserBelongsToTheShop(employee, shopId);

    Shop existingShop = shopRepository.findById(shopId).orElseThrow(() -> {
      log.warn("Employee removal failed: Shop not found with ID: {} by User ID: {}", shopId, currentUser.getId());
      return new NotFoundException("Shop not found with ID: " + shopId);
    });

    existingShop.removeEmployee(employee);
    shopRepository.save(existingShop);
    userService.delete(employeeId);

    log.info("Successfully removed employee ID: {} from Shop ID: {} by User ID: {}", employeeId, shopId, currentUser.getId());
  }
}
