package com.server.auth.dtos;

import lombok.Data;

@Data
public class LoginResponse {
  private Long id;
  private String name;
  private String email;
  private String accessToken;
  private String refreshToken;
}
