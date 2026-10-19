package com.server.shop.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ShopCreateRequest {
  @NotBlank(message = "Shop name is required.")
  @Size(min = 3, max = 255, message = "Shop name must be between 3 and 255 characters.")
  private String name;

  @NotBlank(message = "Area is required.")
  @Size(min = 3, max = 255, message = "Area must be between 3 and 255 characters.")
  private String area;

  @NotBlank(message = "City is required.")
  @Size(min = 3, max = 255, message = "City must be between 3 and 255 characters.")
  private String city;

  @NotBlank(message = "District is required.")
  @Size(min = 3, max = 255, message = "District must be between 3 and 255 characters.")
  private String district;

  @NotBlank(message = "Address is required.")
  @Size(min = 5, max = 500, message = "Address must be between 5 and 500 characters.")
  private String address;
}