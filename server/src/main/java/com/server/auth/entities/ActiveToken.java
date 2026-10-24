package com.server.auth.entities;

import com.server.common.entities.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@ToString
@Getter
@Setter
@SQLDelete(sql = "UPDATE active_tokens SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
@Entity
@Table(name = "active_tokens")
public class ActiveToken extends BaseEntity {
  @Id
  @Column(name = "token")
  private UUID tokenId;

  @Column(name = "expiry_date")
  private LocalDateTime expiryDate;
}