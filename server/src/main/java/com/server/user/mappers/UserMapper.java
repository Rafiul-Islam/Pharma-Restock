package com.server.user.mappers;

import com.server.admin.dtos.SystemEmployeeRegistrationRequest;
import com.server.auth.dtos.LoginServiceResponse;
import com.server.auth.dtos.UserRegistrationRequest;
import com.server.shop.dtos.ShopEmployeeAddRequest;
import com.server.user.dtos.*;
import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

import java.util.List;
import java.util.Set;

@Mapper(componentModel = "spring")
public interface UserMapper {
  UserDto toDto(User user);
  Set<UserDto> toDtoList(Set<User> users);
  List<UserDto> toDtoList(List<User> users);
  Set<RoleDto> toRoleDtoList(Set<Role> roles);
  Set<PermissionDto> toPermissionDtoList(Set<Permission> permissions);
  User toEntity(UserRegistrationRequest request);
  User toEntity(SystemEmployeeRegistrationRequest request);
  User toEntity(ShopEmployeeAddRequest request);
  void updateEntity(UpdateUserRequest request, @MappingTarget User user);
  LoginServiceResponse convertTo(User user, @MappingTarget LoginServiceResponse loginServiceResponse);
}
