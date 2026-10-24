package com.server.medicine_restock_cart.mappers;

import com.server.medicine_restock_cart.dtos.MedicineRestockCartDto;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface MedicineRestockCartMapper {
  MedicineRestockCartDto toDto (MedicineRestockCart medicineRestockCart);
  List<MedicineRestockCartDto> toDtoList(List<MedicineRestockCart> medicineRestockCarts);
}
