package com.server.auth.services;

import com.server.auth.security.JwtService;
import com.server.user.dtos.UserDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class AuthServices {

  private final JwtService jwtService;

  public Long getCurrentUserId() {
    return jwtService.getJwt().getUserId();
  }

  public String getCurrentUserEmail() {
    return jwtService.getJwt().getClaims().get("email", String.class);
  }

  public String getCurrentUserName() {
    return jwtService.getJwt().getClaims().get("name", String.class);
  }

  public String getCurrentUserRoles() {
    return jwtService.getJwt().getClaims().get("roles", String.class);
  }

public String getCurrentUserPermissions() {
    return jwtService.getJwt().getClaims().get("permissions", String.class);
  }

  public UserDto getCurrentUser() {
    UserDto user = new UserDto();
    user.setId(getCurrentUserId());
    user.setName(getCurrentUserName());
    user.setEmail(getCurrentUserEmail());
//    user.getRoles(getCurrentUserRoles());
//    user.getPermissions(getCurrentUserPermissions());
    return user;
  }
}
