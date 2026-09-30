package com.game.platform.communityservice.entities.concretes;
import java.util.List;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "communities")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Community {
        @Id 
        @GeneratedValue(strategy = GenerationType.UUID)
        private String id;

        @Column(name = "user_id")
        private String userId;

        @Column(name = "community_name")
        private String communityName;

        @Column(name = "members")
        private List<String> members;
}
