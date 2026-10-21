package com.server.shop.mappers;

import com.server.shop.dtos.ShopCreateRequest;
import com.server.shop.dtos.ShopDto;
import com.server.shop.entities.Shop;
import org.mapstruct.Mapper;

import java.util.Set;

@Mapper(componentModel = "spring")
public interface ShopMapper {
  Shop toEntity(ShopCreateRequest shopCreateRequest);
  ShopDto toDto(Shop shop);
  Set<ShopDto> toDtoList(Set<Shop> shops);
}