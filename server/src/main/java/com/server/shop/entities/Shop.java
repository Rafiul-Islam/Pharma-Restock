package com.server.shop.entities;

import com.fasterxml.jackson.annotation.JsonIdentityInfo;
import com.fasterxml.jackson.annotation.ObjectIdGenerators;
import com.server.common.entities.BaseEntity;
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
@ToString(exclude = "users")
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

  @ManyToMany(mappedBy = "shops")
  @Builder.Default
  private Set<User> users = new HashSet<>();

  public void addEmployee(User user) {
    users.add(user);
    user.getShops().add(this);
  }

  public void removeEmployee(User user) {
    users.remove(user);
    user.getShops().remove(this);
  }
}