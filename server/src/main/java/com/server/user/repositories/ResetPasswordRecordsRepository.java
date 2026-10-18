package com.server.user.repositories;


import com.server.user.entities.ResetPasswordRecords;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Repository
public interface ResetPasswordRecordsRepository extends JpaRepository<ResetPasswordRecords, Long> {
  Optional<ResetPasswordRecords> findByUserEmail(String userEmail);
  Optional<ResetPasswordRecords> findByToken(String token);
  @Transactional
  @Modifying
  @Query("delete from ResetPasswordRecords r where r.token = :token")
  void deleteByToken(@Param("token") String token);
}