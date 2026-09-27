package com.game.platform.transactionservice.business.abstracts;

public interface UserValidationService {
        String getUserIdFromToken(String authorizationHeader);
}
