package com.server.shop.services;

import com.server.auth.services.AuthService;
import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.entities.Shop;
import com.server.shop.mappers.ShopMapper;
import com.server.shop.repositories.ShopRepository;
import com.server.user.entities.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Set;

@Slf4j
@Service
@RequiredArgsConstructor
public class ShopService {
  private final ShopRepository shopRepository;
  private final AuthService authService;
  private final ShopMapper shopMapper;

  public Set<Shop> getOwnShops() {
    User currentUser = authService.getCurrentUser();

    log.info("Fetching shops for user ID: {}", currentUser.getId());
    Set<Shop> shops = currentUser.getShops();
    log.info("Successfully retrieved {} shops for user ID: {}", shops != null ? shops.size() : 0, currentUser.getId());

    return shops;
  }

  public Shop createShop(ShopCreateRequest request) {
    User currentUser = authService.getCurrentUser();
    log.debug("Creating shop '{}' for user ID: {}", request.getName(), currentUser.getId());

    Shop shopEntity = shopMapper.toEntity(request);
    shopEntity.addEmployee(currentUser);
    shopEntity.setCreatedBy(currentUser.getId());

    Shop savedShop = shopRepository.save(shopEntity);
    log.info("Successfully created shop ID: {} with name: '{}' by user ID: {}", savedShop.getId(), savedShop.getName(), currentUser.getId());

    return savedShop;
  }
}
