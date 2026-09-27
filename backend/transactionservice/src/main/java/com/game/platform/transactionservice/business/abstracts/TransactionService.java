package com.game.platform.transactionservice.business.abstracts;

import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
import com.game.platform.transactionservice.dto.responses.PostTransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionResponse;

public interface TransactionService {
        TransactionResponse getTransaction(String authorizationHeader);

        PostTransactionResponse postTransaction(PostTransactionRequest postTransactionRequest,
                        String authorizationHeader);
}
