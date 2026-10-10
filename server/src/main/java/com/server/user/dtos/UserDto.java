package com.server.user.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import lombok.*;

import java.util.Set;

@Data
public class UserDto {
  private Long id;
  private String name;
  private String email;

  @JsonIgnoreProperties({"permissions", "users"})
  private Set<Role> roles;

  @JsonIgnoreProperties({"roles", "users"})
  private Set<Permission> permissions;
}
