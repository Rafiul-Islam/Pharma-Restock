package com.server.shop.entities;

import com.fasterxml.jackson.annotation.JsonIdentityInfo;
import com.fasterxml.jackson.annotation.ObjectIdGenerators;
import com.server.common.entities.BaseEntity;
import com.server.medicine.entities.MedicineCompanyRepresentative;
import com.server.medicine_restock_cart.entities.MedicineRestockCart;
import com.server.user.entities.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.HashSet;
import java.util.Set;

@JsonIdentityInfo(
  generator = ObjectIdGenerators.PropertyGenerator.class,
  property = "id"
)
@Setter
@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@SQLDelete(sql = "UPDATE shops SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "shops")
public class Shop extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id")
  private Long id;

  @Column(name = "name")
  private String name;

  @Column(name = "area")
  private String area;

  @Column(name = "city")
  private String city;

  @Column(name = "district")
  private String district;

  @Column(name = "address")
  private String address;

  @Column(name = "created_by")
  private Long createdBy;

  @ManyToMany
  @JoinTable(
    name = "shop_company_representatives",
    joinColumns = @JoinColumn(name = "shop_id"),
    inverseJoinColumns = @JoinColumn(name = "representative_id")
  )
  @Builder.Default
  @ToString.Exclude
  private Set<MedicineCompanyRepresentative> companyRepresentatives = new HashSet<>();

  @ManyToMany(mappedBy = "shops", cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.REMOVE})
  @Builder.Default
  @ToString.Exclude
  private Set<User> users = new HashSet<>();

  @OneToMany(mappedBy = "shop")
  private Set<MedicineRestockCart> medicineRestockCarts = new HashSet<>();

  public void addEmployee(User user) {
    users.add(user);
    user.getShops().add(this);
  }

  public void removeEmployee(User user) {
    users.remove(user);
    user.getShops().remove(this);
  }

  public void setCompanyRepresentative(MedicineCompanyRepresentative medicineCompanyRepresentative) {
    companyRepresentatives.add(medicineCompanyRepresentative);
    medicineCompanyRepresentative.getShops().add(this);
  }

  public void addCart(MedicineRestockCart medicineRestockCart) {
    medicineRestockCarts.add(medicineRestockCart);
    medicineRestockCart.setShop(this);
  }

  public void removeCart(MedicineRestockCart medicineRestockCart) {
    medicineRestockCarts.remove(medicineRestockCart);
    medicineRestockCart.setShop(null);
  }

}