package com.server.auth.security;

import com.server.user.entities.Permission;
import com.server.user.entities.Role;
import com.server.user.entities.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RequiredArgsConstructor
@Service
public class JwtService {

  private final JwtConfig jwtConfig;
  private final HttpServletRequest request;

  public Jwt generateAccessToken(User user) {
    return generateToken(user, Long.parseLong(jwtConfig.getAccessTokenExpirationInSeconds()));
  }

  public Jwt generateRefreshToken(User user) {
    return generateToken(user, Long.parseLong(jwtConfig.getRefreshTokenExpirationInSeconds()));
  }

  private Jwt generateToken(User user, long TokenExpirationInSeconds) {
    String tokenId = UUID.randomUUID().toString();

    List<String> roles = user.getRoles().stream()
      .map(Role::getName)
      .collect(Collectors.toList());

    List<String> permissions = user.getPermissions().stream()
      .map(Permission::getName)
      .collect(Collectors.toList());

    var claims = Jwts.claims()
      .setId(tokenId)
      .setSubject(String.valueOf(user.getId()))
      .add("name", String.valueOf(user.getName()))
      .add("email", user.getEmail())
      .add("roles", roles)
      .add("permissions", permissions)
      .setIssuedAt(new Date())
      .setExpiration(new Date(System.currentTimeMillis() + 1000 * TokenExpirationInSeconds))
      .build();

    return new Jwt(claims, jwtConfig.getSecretKey());
  }

  private Claims getClaims(String token) {
    return Jwts.parser()
      .verifyWith(jwtConfig.getSecretKey())
      .build()
      .parseSignedClaims(token)
      .getPayload();
  }

  public Jwt parseToken(String token) {
    try {
      var claims = getClaims(token);
      return new Jwt(claims, jwtConfig.getSecretKey());
    } catch (Exception e) {
      return null;
    }
  }

  public Jwt getJwt() {
    return parseToken(getCurrentToken());
  }

  private String getCurrentToken() {
    String authHeader = request.getHeader("Authorization");
    if (authHeader == null || !authHeader.startsWith("Bearer ")) return null;
    return authHeader.replace("Bearer ", "");
  }

  public String validateTokenAndExtractTokenSubject(String token) {
    return Jwts.parser()
      .verifyWith(jwtConfig.getSecretKey())
      .build()
      .parseSignedClaims(token)
      .getPayload()
      .getSubject();
  }

  public boolean isTokenExpired(String token) {
    try {
      Date expiration = Jwts.parser()
        .verifyWith(jwtConfig.getSecretKey())
        .build()
        .parseSignedClaims(token)
        .getPayload()
        .getExpiration();

      return expiration.before(new Date());
    } catch (JwtException | IllegalArgumentException e) {
      return true;
    }
  }
}
