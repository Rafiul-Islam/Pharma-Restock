package com.server.user.repositories;


import com.server.user.entities.SignupVerificationRecords;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Repository
public interface SignupVerificationRecordsRepository extends JpaRepository<SignupVerificationRecords, Long> {
  Optional<SignupVerificationRecords> findByUserEmail(String userEmail);
  Optional<SignupVerificationRecords> findByToken(String token);

  @Transactional
  @Modifying
  @Query("delete from SignupVerificationRecords s where s.token = :token")
  void deleteByToken(@Param("token") String token);
}