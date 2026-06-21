package com.game.platform.userservice.entities.concretes;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.CurrentTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.game.platform.userservice.entities.enums.UserRole;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Table(name="Users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Builder
public class User implements UserDetails {
        @Id
        @GeneratedValue(strategy = GenerationType.UUID)
        @Column(name="id")
        private String id;

        @Column(name="email", nullable = false, unique = true)
        private String email;

        @Column(name="first_name", nullable = false)
        private String firstName;

        @Column(name="last_name", nullable = false)
        private String lastName;

        @Column(name="password", nullable = false)
        private String password;

        @Enumerated(EnumType.STRING)
        @Builder.Default
        private UserRole role = UserRole.USER;

        @CreationTimestamp
        @Column(name="created_at", nullable = false)
        private LocalDateTime createdAt;

        @UpdateTimestamp
        @Column(name="updated_at")
        private LocalDateTime updatedAt;

        @Override
        public Collection<? extends GrantedAuthority> getAuthorities() {
                return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
        }

        @Override
        public String getUsername() {
                return email;
        }
}
