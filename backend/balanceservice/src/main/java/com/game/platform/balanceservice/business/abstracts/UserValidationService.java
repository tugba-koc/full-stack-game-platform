package com.game.platform.balanceservice.business.abstracts;

public interface UserValidationService {
        String getUserIdFromToken(String authorizationHeader);
}
