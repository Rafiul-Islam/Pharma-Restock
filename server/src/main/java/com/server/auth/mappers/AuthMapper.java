package com.server.auth.mappers;

import com.server.auth.dtos.LoginResponse;
import com.server.auth.dtos.LoginServiceResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface AuthMapper {
    LoginResponse toLoginDto(LoginServiceResponse loginServiceResponse, @MappingTarget LoginResponse loginResponse);
}
