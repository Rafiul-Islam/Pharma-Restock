package com.server.user.repositories;


import com.server.user.entities.Role;
import com.server.user.entities.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
  @EntityGraph(attributePaths = {"roles", "permissions"})
  @Query("select u from User u")
  List<User> findAllWithRolesAndPermissions();

  @EntityGraph(attributePaths = {"roles", "permissions"})
  @Query("SELECT DISTINCT u FROM User u JOIN u.roles r WHERE r IN :roles")
  List<User> findUsersByRoles(Set<Role> roles);

  @EntityGraph(attributePaths = {"roles", "permissions"})
  Optional<User> findByEmail(String email);

  @EntityGraph(attributePaths = {"roles", "permissions"})
  Optional<User> findById(@Param("id") Long id);

  @Transactional
  @Modifying
  @Query("delete from User u where u.email = :email")
  void deleteByEmail(@Param("email") String email);
}
