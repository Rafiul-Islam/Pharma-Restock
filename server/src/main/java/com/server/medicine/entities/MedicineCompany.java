package com.server.medicine.entities;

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
@SQLDelete(sql = "UPDATE medicine_companies SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "medicine_companies")
public class MedicineCompany extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id")
  private Long id;

  @Column(name = "name")
  private String name;

  @Column(name = "email")
  private String email;

  @Column(name = "website")
  private String website;

  @Column(name = "phone_number")
  private String phoneNumber;

  @Column(name = "office_address")
  private String officeAddress;

  @OneToMany(mappedBy = "company", cascade = {CascadeType.PERSIST, CascadeType.REMOVE}, orphanRemoval = true)
  private Set<Medicine> medicines = new HashSet<>();

  @OneToMany(mappedBy = "medicineCompany", cascade = {CascadeType.PERSIST, CascadeType.REMOVE}, orphanRemoval = true)
  private Set<MedicineCompanyRepresentative> companyRepresentatives = new HashSet<>();

  public void addMedicine(Medicine medicine) {
    this.medicines.add(medicine);
    medicine.setCompany(this);
  }

  public void removeMedicine(Medicine medicine) {
    this.medicines.remove(medicine);
    medicine.setCompany(null);
  }

  public void addRepresentative(MedicineCompanyRepresentative medicineCompanyRepresentative) {
    companyRepresentatives.add(medicineCompanyRepresentative);
    medicineCompanyRepresentative.setMedicineCompany(this);
  }

  public void removeMedicine(MedicineCompanyRepresentative medicineCompanyRepresentative) {
    companyRepresentatives.remove(medicineCompanyRepresentative);
    medicineCompanyRepresentative.setMedicineCompany(this);
  }

}