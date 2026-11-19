package com.game.platform.communityservice.dataAccess.abstracts;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.game.platform.communityservice.entities.concretes.Community;

public interface CommunityRepository extends JpaRepository<Community, String> {
        List<Community> findAllByUserId(String userId);

        List<Community> findAllByUserIdIgnoreCase(String email);

        List<Community> findDistinctByAcceptedMembersIgnoreCase(String email);

        default List<Community> findAllByOwnerOrAcceptedMember(String email) {
                Map<String, Community> communities = new LinkedHashMap<>();
                findAllByUserIdIgnoreCase(email)
                                .forEach(community -> communities.put(community.getId(), community));
                findDistinctByAcceptedMembersIgnoreCase(email)
                                .forEach(community -> communities.putIfAbsent(community.getId(), community));
                return List.copyOf(communities.values());
        }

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