package com.game.platform.communityservice.business.abstracts;

import java.util.List;
import com.game.platform.communityservice.dto.responses.CommunityResponse;
import com.game.platform.communityservice.dto.responses.CommunityMemberResponse;
import com.game.platform.communityservice.dto.responses.ReceivedCommunityInvitationResponse;

public interface CommunityService {
        CommunityResponse createCommunity(String ownerEmail, String communityName);

        List<CommunityResponse> getMyCommunities(String ownerEmail);

        void inviteMember(String communityId, String inviterEmail, String recipientEmail, String authorizationHeader);

        List<CommunityMemberResponse> getMembers(String email, String authorizationHeader);

        List<String> getInvitedMembers(String email);

        List<ReceivedCommunityInvitationResponse> getReceivedInvitations(String email);

        void joinCommunity(String communityId, String memberEmail);

        void removeAccountFromCommunities(String email);
}
