package com.server.medicine.entities;

import com.server.common.entities.BaseEntity;
import com.server.shop.entities.Shop;
import com.server.user.entities.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.HashSet;
import java.util.Set;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@SQLDelete(sql = "UPDATE company_representatives SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "company_representatives")
public class MedicineCompanyRepresentative extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "medicine_company_id")
  private MedicineCompany medicineCompany;

  @ManyToMany(mappedBy = "companyRepresentatives")
  @Builder.Default
  private Set<Shop> shops = new HashSet<>();

  @Column(name = "name")
  private String name;

  @Column(name = "email")
  private String email;

  @Column(name = "phone", length = 100)
  private String phone;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "updated_by")
  private User updatedBy;
}
