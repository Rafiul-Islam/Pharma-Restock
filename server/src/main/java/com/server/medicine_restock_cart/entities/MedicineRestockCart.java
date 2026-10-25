package com.server.medicine_restock_cart.entities;

import com.server.common.entities.BaseEntity;
import com.server.medicine.entities.Medicine;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Getter
@Setter
@SQLDelete(sql = "UPDATE medicine_restock_carts SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "medicine_restock_carts")
public class MedicineRestockCart extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(name = "id")
  private UUID id;

  @OneToMany(mappedBy = "cart", cascade = {CascadeType.MERGE, CascadeType.REMOVE}, fetch = FetchType.EAGER, orphanRemoval = true)
  private Set<MedicineRestockCartItem> cartItems = new HashSet<>();

  public MedicineRestockCartItem addCartItem(Medicine medicine, Integer quantity) {
    MedicineRestockCartItem cartItem = getCartItem(medicine.getId());

    if (cartItem != null) {
      cartItem.setQuantity(quantity);
    } else {
      cartItem = new MedicineRestockCartItem();
      cartItem.setMedicine(medicine);
      cartItem.setQuantity(quantity);
      cartItem.addToCart(this);
    }
    cartItems.add(cartItem);

    return cartItem;
  }

  public MedicineRestockCartItem getCartItem(Long medicineId) {
    return cartItems.stream()
      .filter(item -> item.getMedicine().getId().equals(medicineId))
      .findFirst()
      .orElse(null);
  }

  public Integer getTotal() {
    return cartItems.size();
  }

  public void removeItem(MedicineRestockCartItem cartItem) {
    cartItems.remove(cartItem);
    cartItem.setCart(null);
  }
}