package com.game.platform.userservice.dataAccess.abstracts;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;

import com.game.platform.userservice.entities.concretes.User;

public interface UserRepository extends JpaRepository<User, String> {
        boolean existsByEmail(String email); // TODO: may be removed

        Optional<User> findByEmail(String email);

        @Query("select user from User user where lower(user.email) in :emails")
        List<User> findAllByNormalizedEmails(@Param("emails") Collection<String> emails);
}
