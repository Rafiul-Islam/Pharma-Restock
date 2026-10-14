package com.server.auth.dtos;

import lombok.Data;

@Data
public class RefreshTokenRequest {
  private String refreshToken;
}
