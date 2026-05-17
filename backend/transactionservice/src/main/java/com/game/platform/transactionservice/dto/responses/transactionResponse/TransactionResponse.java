package com.game.platform.transactionservice.dto.responses.transactionResponse;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TransactionResponse {
        private List<TransactionItemResponse> transaction;
        private String userId;
}
