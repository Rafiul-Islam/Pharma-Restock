package com.server.auth.dtos;

import com.server.user.dtos.UserDto;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginResponse extends UserDto {
  private String accessToken;
}
