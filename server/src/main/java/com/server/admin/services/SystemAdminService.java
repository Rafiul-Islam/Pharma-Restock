package com.server.admin.services;

import com.server.admin.dtos.AdminDashboardDto;
import com.server.admin.dtos.SystemEmployeeRegistrationRequest;
import com.server.auth.exceptions.AuthorizationException;
import com.server.auth.services.AuthService;
import com.server.auth.services.SignupEmailService;
import com.server.medicine.entities.Medicine;
import com.server.medicine.entities.MedicineCompany;
import com.server.medicine.services.MedicineCompanyService;
import com.server.medicine.services.MedicineService;
import com.server.medicine_restock_cart.enums.MedicineRestockOrderStatus;
import com.server.medicine_restock_cart.repositories.MedicineRestockCartRepository;
import com.server.shop.entities.Shop;
import com.server.shop.services.ShopService;
import com.server.user.services.UserService;
import com.server.common.enums.ApiMessage;
import com.server.user.entities.User;
import com.server.user.enums.Role;
import com.server.user.mappers.UserMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@RequiredArgsConstructor
@Service
public class SystemAdminService {
  private final UserService userService;
  private final UserMapper userMapper;
  private final PasswordEncoder passwordEncoder;
  private final SignupEmailService signupEmailService;
  private final AuthService authService;
  private final ShopService shopService;
  private final MedicineService medicineService;
  private final MedicineCompanyService medicineCompanyService;
  private final MedicineRestockCartRepository medicineRestockCartRepository;

  public void addSystemMember(SystemEmployeeRegistrationRequest request) {
    String email = request.getEmail();
    userService.getUserByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.AUTH_USER_EMAIL_DUPLICATION_MESSAGE.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    Role role = null;
    try {
       role = Role.valueOf(request.getRole());
    }
    catch (Exception e) {
      throw new IllegalArgumentException("Invalid Role");
    }

    User currentUser = authService.getCurrentUser();
    if (role == Role.SUPER_ADMIN && !currentUser.hasRole(userService.getRoleByName(Role.SUPER_ADMIN))) {
      throw new AuthorizationException("Only a super admin can create another super admin");
    }

    var roleEntity = userService.getRoleByName(role);
    var rolePermissions = roleEntity.getPermissions();
    user.addRole(roleEntity);
    user.addPermissions(rolePermissions);
    user.setAddedBy(authService.getCurrentUserId());

    try {
      signupEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }

    userService.createUser(user);
  }

  @Transactional
  public void addInitialSystemMember(SystemEmployeeRegistrationRequest request) {
    String email = request.getEmail();
    userService.getUserByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.AUTH_USER_EMAIL_DUPLICATION_MESSAGE.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    Role role = null;
    try {
      role = Role.valueOf(request.getRole());
    }
    catch (Exception e) {
      throw new IllegalArgumentException("Invalid Role");
    }
    var roleEntity = userService.getRoleByName(role);
    var rolePermissions = roleEntity.getPermissions();
    user.addRole(roleEntity);
    user.addPermissions(rolePermissions);
    user.setAddedBy(1L);
    user.setIsVerified(true);

    userService.createUser(user);
  }

  public AdminDashboardDto getDashboard() {
    List<Shop> shops = shopService.getAllShops();
    List<User> shopOwners = userService.findAllShopOwners();
    List<User> allUsers = userService.findAll();
    List<MedicineCompany> companies = medicineCompanyService.getAll();
    List<Medicine> medicines = medicineService.getAll();

    AdminDashboardDto dto = new AdminDashboardDto();
    dto.setShopCount((long) shops.size());
    dto.setUserCount((long) shopOwners.size());
    dto.setMedicineCompanyCount((long) companies.size());
    dto.setMedicineCount((long) medicines.size());

    dto.setPendingVerificationUserCount(
      allUsers.stream().filter(user -> Boolean.FALSE.equals(user.getIsVerified())).count()
    );
    dto.setMemberCount((long) allUsers.size());
    dto.setOrderCount(medicineRestockCartRepository.count());
    dto.setPendingOrderCount(
      medicineRestockCartRepository.countByStatus_Name(MedicineRestockOrderStatus.PENDING.name())
    );

    dto.setRecentMedicines(
      medicines.stream()
        .sorted(Comparator.comparing(Medicine::getId).reversed())
        .limit(5)
        .map(medicine -> {
          AdminDashboardDto.RecentMedicineDto recentMedicineDto = new AdminDashboardDto.RecentMedicineDto();
          recentMedicineDto.setId(medicine.getId());
          recentMedicineDto.setName(medicine.getName());
          recentMedicineDto.setCompany(medicine.getCompany() != null ? medicine.getCompany().getName() : null);
          return recentMedicineDto;
        })
        .collect(Collectors.toList())
    );

    dto.setRecentShops(
      shops.stream()
        .sorted(Comparator.comparing(Shop::getId).reversed())
        .limit(5)
        .map(shop -> {
          AdminDashboardDto.RecentShopDto recentShopDto = new AdminDashboardDto.RecentShopDto();
          recentShopDto.setId(shop.getId());
          recentShopDto.setName(shop.getName());
          recentShopDto.setCity(shop.getCity());
          return recentShopDto;
        })
        .collect(Collectors.toList())
    );

    dto.setUsersByRole(
      allUsers.stream()
        .flatMap(user -> user.getRoles().stream())
        .collect(Collectors.groupingBy(com.server.user.entities.Role::getLabel, Collectors.counting()))
        .entrySet()
        .stream()
        .map(entry -> {
          AdminDashboardDto.RoleBreakdownDto roleBreakdownDto = new AdminDashboardDto.RoleBreakdownDto();
          roleBreakdownDto.setRole(entry.getKey());
          roleBreakdownDto.setCount(entry.getValue());
          return roleBreakdownDto;
        })
        .collect(Collectors.toList())
    );

    return dto;
  }
}
