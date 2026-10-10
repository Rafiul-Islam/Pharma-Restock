package com.server.user.entities;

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
@SQLDelete(sql = "UPDATE permissions SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "permissions")
public class Permission extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id")
  private Integer id;

  @Column(name = "name")
  private String name;

  @Column(name = "label")
  private String label;

  @ManyToMany(mappedBy = "permissions")
  private Set<User> users = new HashSet<>();

  @ManyToMany(mappedBy = "permissions")
  private Set<Role> roles = new HashSet<>();

  @Override
  public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof Permission permission)) return false;
    return id != null && id.equals(permission.id);
  }

  @Override
  public int hashCode() {
    return getClass().hashCode();
  }
}