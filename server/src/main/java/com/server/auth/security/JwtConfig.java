package com.server.auth.security;

import io.jsonwebtoken.security.Keys;
import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;

@Component
@Data
public class JwtConfig {
  @Value("${spring.jwt.secret}")
  private String secret;

  @Value("${spring.jwt.access-token-expiration-in-seconds}")
  private String accessTokenExpirationInSeconds;

  @Value("${spring.jwt.refresh-token-expiration-in-seconds}")
  private String refreshTokenExpirationInSeconds;

  public SecretKey getSecretKey() {
    return Keys.hmacShaKeyFor(secret.getBytes());
  }

  public String getAccessTokenExpirationInSeconds() {
    return accessTokenExpirationInSeconds;
  }

  public String getRefreshTokenExpirationInSeconds() {
    return refreshTokenExpirationInSeconds;
  }
}
