package com.game.platform.userservice.dataAccess.abstracts;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.game.platform.userservice.entities.concretes.User;

@Repository
public interface UserRepository extends JpaRepository<User, String> {
        boolean existsByEmail(String email); // TODO: may be removed
        Optional<User> findByEmail(String email);
}
