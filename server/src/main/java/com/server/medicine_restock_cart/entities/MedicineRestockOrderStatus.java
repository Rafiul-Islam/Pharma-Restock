package com.server.medicine_restock_cart.entities;

import com.server.common.entities.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@SQLDelete(sql = "UPDATE medicine_restock_order_statuses SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "medicine_restock_order_statuses")
public class MedicineRestockOrderStatus extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id")
  private Integer id;

  @Column(name = "name")
  private String name;

  @Column(name = "label")
  private String label;

  @OneToMany(mappedBy = "status")
  private Set<MedicineRestockCart> medicineRestockCarts = new HashSet<>();

}