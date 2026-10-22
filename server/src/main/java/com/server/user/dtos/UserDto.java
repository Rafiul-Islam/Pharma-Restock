package com.server.user.dtos;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.*;

import java.util.Set;

@Data
public class UserDto {
  private Long id;
  private String name;
  private String email;
  private Boolean isVerified;

  @JsonIgnoreProperties({"permissions", "users"})
  private Set<RoleDto> roles;

  @JsonIgnoreProperties({"roles", "users"})
  @JsonIgnore
  private Set<PermissionDto> permissions;
}
