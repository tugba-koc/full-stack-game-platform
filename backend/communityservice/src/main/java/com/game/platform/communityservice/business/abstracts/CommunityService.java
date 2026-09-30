package com.game.platform.communityservice.business.abstracts;

import java.util.List;
import com.game.platform.communityservice.dto.responses.CommunityResponse;
import com.game.platform.communityservice.dto.responses.CommunityMemberResponse;

public interface CommunityService {
        CommunityResponse createCommunity(String ownerEmail, String communityName);

        void sendFriendInvitation(String inviterEmail, String recipientEmail);

        void sendFriendInvitation(String communityId, String inviterEmail, String recipientEmail);

        List<CommunityMemberResponse> getMembers(String email, String authorizationHeader);

        List<String> getInvitedMembers(String email);

        void joinCommunity(String communityId, String memberEmail);
}
