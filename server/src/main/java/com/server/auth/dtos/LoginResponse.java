package com.server.auth.dtos;

import com.server.user.dtos.UserDto;
import lombok.*;

@Getter
@Setter
public class LoginResponse extends UserDto {
  private String accessToken;
  private String refreshToken;
}
