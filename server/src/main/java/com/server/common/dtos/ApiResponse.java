package com.server.common.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@NoArgsConstructor
@Data
public class ApiResponse<T> {
  private boolean success;
  private String message;
  private T payload;
  private LocalDateTime timestamp = LocalDateTime.now();

  public ApiResponse(boolean success, String message, T payload) {
    this.success = success;
    this.message = message;
    this.payload = payload;
  }
}
