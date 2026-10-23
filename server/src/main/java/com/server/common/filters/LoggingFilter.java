package com.server.common.filters;

import com.server.auth.services.AuthService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Slf4j
@Component
public class LoggingFilter extends OncePerRequestFilter {
  private final AuthService authService;

  public LoggingFilter(AuthService authService) {
    this.authService = authService;
  }

  @Override
  protected void doFilterInternal(
    HttpServletRequest request,
    HttpServletResponse response,
    FilterChain filterChain
  ) throws ServletException, IOException {

    String currentUserEmail = authService.getCurrentUserEmail() != null ? authService.getCurrentUserEmail() : "Unknown";
    log.info("Request: {} {} By User {}", request.getMethod(), request.getRequestURI(), currentUserEmail);
    filterChain.doFilter(request, response);
    log.info("Response: {} {} -> {}", request.getMethod(), request.getRequestURI(), response.getStatus());

  }
}
