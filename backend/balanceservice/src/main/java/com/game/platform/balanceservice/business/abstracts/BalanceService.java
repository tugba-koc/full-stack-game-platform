package com.game.platform.balanceservice.business.abstracts;

import com.game.platform.balanceservice.dto.requests.PostBalanceRequest;
import com.game.platform.balanceservice.dto.responses.GetBalanceResponse;
import com.game.platform.balanceservice.dto.responses.PostBalanceResponse;

public interface BalanceService {
        GetBalanceResponse getBalance(String userId);

        PostBalanceResponse postBalance(String userId, PostBalanceRequest postBalanceRequest);
}
