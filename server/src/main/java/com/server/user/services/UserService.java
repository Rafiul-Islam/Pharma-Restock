package com.server.user.services;

import com.server.common.enums.ApiMessage;
import com.server.user.dtos.RegisterUserRequest;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import com.server.user.mappers.UserMapper;
import com.server.user.repositories.RoleRepository;
import com.server.user.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {
  private final UserRepository userRepository;
  private final UserMapper userMapper;
  private final PasswordEncoder passwordEncoder;
  private final RoleRepository roleRepository;
  private final SignupEmailService signupEmailService;

  public void registerUser(RegisterUserRequest request) {
    String email = request.getEmail();
    userRepository.findByEmail(email).ifPresent((user) -> {
      throw new RuntimeException(ApiMessage.USER_EMAIL_DUPLICATION.getMessage());
    });
    User user = userMapper.toEntity(request);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    var shopOwnerRole = getRoleByName(com.server.user.enums.Role.SHOP_OWNER);
    var rolePermissions = shopOwnerRole.getPermissions();
    user.addRole(shopOwnerRole);
    user.addPermissions(rolePermissions);

    try {
      signupEmailService.sendEmail(user);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }

    userRepository.save(user);
  }

  private Role getRoleByName(com.server.user.enums.Role role) {
    return roleRepository.findByName(role.name()).orElseThrow(() -> new RuntimeException(ApiMessage.ROLE_NOT_FOUND.getMessage()));
  }

  public Optional<User> getUserByEmail(String email) {
    return userRepository.findByEmail(email);
  }

  public void save(User user) {
    userRepository.save(user);
  }

  public void deleteByEmail(String email) {
    userRepository.deleteByEmail(email);
  }

  public Optional<User> getUserById(Long userId) {
    return userRepository.findById(userId);
  }
}
