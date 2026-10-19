package com.server.shop.dtos;

import lombok.Data;

@Data
public class ShopDto {
  private Long id;
  private String name;
  private String area;
  private String city;
  private String district;
  private String address;
}