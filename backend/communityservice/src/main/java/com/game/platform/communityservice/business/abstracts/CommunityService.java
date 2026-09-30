package com.game.platform.communityservice.business.abstracts;
import java.util.List;
public interface CommunityService {
        void sendFriendInvitation(String inviterEmail, String recipientEmail);
        List<String> getMembers(String email);
}
