package com.server.medicine_restock_cart.entities;

import com.server.common.entities.BaseEntity;
import com.server.medicine.entities.Medicine;
import com.server.user.entities.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

@Getter
@Setter
@SQLDelete(sql = "UPDATE medicine_restock_cart_items SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "medicine_restock_cart_items")
public class MedicineRestockCartItem extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id")
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "cart_id")
  private MedicineRestockCart cart;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "medicine_id")
  private Medicine medicine;

  @Column(name = "quantity")
  private Integer quantity;

  @ManyToOne
  @JoinColumn(name = "updated_by")
  private User updatedBy;

  public void addToCart(MedicineRestockCart cart) {
    this.cart = cart;
    cart.getCartItems().add(this);
  }
}