package com.game.platform.communityservice.dataAccess.abstracts;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.game.platform.communityservice.entities.concretes.Community;

@Repository
public interface CommunityRepository extends JpaRepository<Community, String> {
        List<Community> findAllByUserId(String userId);
}