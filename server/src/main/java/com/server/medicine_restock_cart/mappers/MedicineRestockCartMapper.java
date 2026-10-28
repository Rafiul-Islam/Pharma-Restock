package com.server.medicine_restock_cart.mappers;

import com.server.medicine_restock_cart.dtos.MedicineRestockCartDto;
import com.server.medicine_restock_cart.dtos.MedicineRestockCartItemDto;
import com.server.medicine_restock_cart.dtos.UpdateCartItemRequest;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.medicine_restock_cart.entities.MedicineRestockCartItem;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;
import java.util.Set;

@Mapper(componentModel = "spring")
public interface MedicineRestockCartMapper {
  @Mapping(target = "total", expression = "java(medicineRestockCart.getTotal())")
  @Mapping(target = "status", source = "status.label")
  MedicineRestockCartDto toDto(MedicineRestockCart medicineRestockCart);

  Set<MedicineRestockCartDto> toDtos(Set<MedicineRestockCart> medicineRestockCarts);

  @Mapping(source = "medicine", target = "medicine")
  @Mapping(source = "medicine.company.name", target = "medicine.company")
  @Mapping(source = "updatedBy.name", target = "lastUpdatedBy")
  MedicineRestockCartItemDto toDto(MedicineRestockCartItem medicineRestockCartItem);

  List<MedicineRestockCartItemDto> toCartItemDtoList(List<MedicineRestockCartItem> medicineRestockCartItem);

  MedicineRestockCartItem toUpdateEntity(UpdateCartItemRequest request, @MappingTarget MedicineRestockCartItem cartItem);
}
