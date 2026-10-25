package com.server.user.entities;


import com.server.common.entities.BaseEntity;
import com.server.shop.entities.Shop;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@SQLDelete(sql = "UPDATE users SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "users")
public class User extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id")
  private Long id;

  @Column(name = "name")
  private String name;

  @Column(name = "email")
  private String email;

  @Column(name = "password")
  private String password;

  @Column(name = "is_verified", nullable = false)
  @ColumnDefault("false")
  private Boolean isVerified = false;

  @Column(name = "added_by")
  private Long addedBy;

  @LastModifiedDate
  @Column(name = "verified_at")
  private LocalDateTime verifiedAt;

  @ManyToMany(cascade = {CascadeType.PERSIST})
  @JoinTable(
    name = "user_roles",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "role_id")
  )
  @Builder.Default
  private Set<Role> roles = new HashSet<>();

  @ManyToMany(cascade = {CascadeType.PERSIST})
  @JoinTable(
    name = "user_permissions",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "permission_id")
  )
  @Builder.Default
  private Set<Permission> permissions = new HashSet<>();

  @OneToMany(mappedBy = "user", cascade = {CascadeType.PERSIST, CascadeType.REMOVE}, orphanRemoval = true)
  @Builder.Default
  private List<Address> addresses = new ArrayList<>();

  @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
  @JoinTable(
    name = "user_shops",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "shop_id")
  )
  @Builder.Default
  private Set<Shop> shops = new HashSet<>();

  @PrePersist
  void onCreate() {
    if (isVerified == null) isVerified = false;
  }

  public void addRole(Role role) {
    roles.add(role);
    role.getUsers().add(this);
  }

  public boolean hasRole(Role role) {
    return roles.contains(role);
  }

  public boolean hasPermission(Permission permission) {
    return permissions.contains(permission);
  }

  public void addPermissions(Set<Permission> permissions) {
    permissions.forEach(p -> {
      this.permissions.add(p);
      p.getUsers().add(this);
    });
  }

  @Override
  public String toString() {
    return "User{" +
      "id=" + id +
      ", name='" + name + '\'' +
      ", email='" + email + '\'' +
      ", password='" + password + '\'' +
      ", roles=" + roles +
      ", permissions=" + permissions +
      '}';
  }
}
