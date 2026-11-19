package com.game.platform.communityservice.dataAccess.abstracts;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.game.platform.communityservice.entities.concretes.Community;

public interface CommunityRepository extends JpaRepository<Community, String> {
        List<Community> findAllByUserId(String userId);

        @Query("select distinct community from Community community "
                        + "left join community.acceptedMembers acceptedEmail "
                        + "where lower(community.userId) = lower(:email) "
                        + "or lower(acceptedEmail) = lower(:email)")
        List<Community> findAllByOwnerOrAcceptedMember(@Param("email") String email);

        default boolean existsSharedCommunity(String firstEmail, String secondEmail) {
                return findAllByOwnerOrAcceptedMember(firstEmail).stream()
                                .anyMatch(community -> community.getUserId().equalsIgnoreCase(secondEmail)
                                                || community.getAcceptedMembers().stream()
                                                                .anyMatch(email -> email.equalsIgnoreCase(secondEmail)));
        }

        @Query("select distinct community from Community community join community.invitedMembers invitedEmail "
                        + "where lower(invitedEmail) = lower(:email)")
        List<Community> findAllInvitationsForEmail(@Param("email") String email);
}