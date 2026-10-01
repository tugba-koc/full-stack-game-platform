package com.game.platform.communityservice.dto.responses;

public record CommunityMemberResponse(
                String communityId,
                String communityName,
                String userId,
                String email,
                String firstName,
                String lastName,
                boolean isManager,
                boolean isCurrentUser) {
}