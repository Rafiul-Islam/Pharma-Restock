package com.server.shop.services;

import com.server.auth.services.AuthService;
import com.server.auth.services.SignupEmailService;
import com.server.auth.services.UserService;
import com.server.common.enums.ApiMessage;
import com.server.auth.exceptions.AuthorizationException;
import com.server.common.exceptions.NotFoundException;
import com.server.shop.dtos.AddShopEmployeeRequest;
import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.entities.Shop;
import com.server.shop.mappers.ShopMapper;
import com.server.shop.repositories.ShopRepository;
import com.server.user.entities.User;
import com.server.user.enums.Role;
import com.server.user.mappers.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Set;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ShopService {
  private final ShopRepository shopRepository;
  private final AuthService authService;
  private final ShopMapper shopMapper;
  private final UserService userService;
  private final UserMapper userMapper;
  private final PasswordEncoder passwordEncoder;
  private final SignupEmailService signupEmailService;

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

  public void addShopEmployee(Long shopId, AddShopEmployeeRequest request) {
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

    try {
      signupEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }

    userService.createUser(user);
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

  private void validateShopEmployeeCreationAuthorization(User currentUser, Long shopId, String roleOfAddedEmployee) {
    validateDoesCurrentUserBelongsToTheShop(currentUser, shopId);

    com.server.user.entities.Role shopOwnerRole = userService.getRoleByName(Role.SHOP_OWNER);
    if (roleOfAddedEmployee.equals(Role.SHOP_OWNER.name()) && !currentUser.hasRole(shopOwnerRole)){
      log.warn("User Id {} not a SHOP OWNER try to add SHOP OWNER to Shop Id {}.", currentUser.getId(), shopId);
      throw new AuthorizationException();
    }

    if (roleOfAddedEmployee.equals(Role.SHOP_MANAGER.name()) && !currentUser.hasRole(shopOwnerRole)){
      log.warn("User Id {} not a SHOP OWNER try to add SHOP MANAGER to Shop Id {}.", currentUser.getId(), shopId);
      throw new AuthorizationException();
    }
  }

  private static void validateDoesCurrentUserBelongsToTheShop(User currentUser, Long shopId) {
    currentUser.getShops().stream()
      .filter(shop -> shop.getId().equals(shopId))
      .findAny()
      .orElseThrow(() -> {
        log.warn("User Id {} try to add employee to Shop Id {}. Which is not his/her shop", currentUser.getId(), shopId);
        return new AuthorizationException();
      });
  }
}
