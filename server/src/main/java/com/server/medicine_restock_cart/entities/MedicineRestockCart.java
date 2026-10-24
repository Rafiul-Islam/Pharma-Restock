package com.server.medicine_restock_cart.entities;

import com.server.common.entities.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.UUID;

@Getter
@Setter
@SQLDelete(sql = "UPDATE medicine_restock_carts SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "medicine_restock_carts")
public class MedicineRestockCart extends BaseEntity {
  @Id
  @Column(name = "id", nullable = false)
  private UUID id;
}