package com.game.platform.communityservice.dataAccess.abstracts;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.game.platform.communityservice.entities.concretes.Community;

public interface CommunityRepository extends JpaRepository<Community, String> {
        List<Community> findAllByUserId(String userId);

        @Query("select distinct community from Community community join community.invitedMembers invitedEmail "
                        + "where lower(invitedEmail) = lower(:email)")
        List<Community> findAllInvitationsForEmail(@Param("email") String email);
}