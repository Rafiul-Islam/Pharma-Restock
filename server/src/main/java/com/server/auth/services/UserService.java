package com.server.auth.services;

import com.server.common.enums.ApiMessage;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import com.server.user.repositories.RoleRepository;
import com.server.user.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;

  public Role getRoleByName(com.server.user.enums.Role role) {
    return roleRepository.findByName(role.name()).orElseThrow(() -> new RuntimeException(ApiMessage.USER_ROLE_NOT_FOUND_MESSAGE.getMessage()));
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
