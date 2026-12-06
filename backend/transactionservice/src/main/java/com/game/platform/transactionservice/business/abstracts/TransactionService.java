package com.game.platform.transactionservice.business.abstracts;

import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
import com.game.platform.transactionservice.dto.responses.PostTransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionResponse;
import com.game.platform.transactionservice.responsiblegaming.RiskNotice;

public interface TransactionService {
        TransactionResponse getTransactionAsc(String authorizationHeader);

        TransactionResponse getTransactionDesc(String authorizationHeader);

        PostTransactionResponse postTransaction(PostTransactionRequest postTransactionRequest,
                        String authorizationHeader);

        RiskNotice getResponsibleGamingNotice(String transactionId, String authorizationHeader);
}
