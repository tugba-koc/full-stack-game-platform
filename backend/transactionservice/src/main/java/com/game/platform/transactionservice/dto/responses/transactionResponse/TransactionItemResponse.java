package com.game.platform.transactionservice.dto.responses.transactionResponse;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionItemResponse {
        private String description;
        private Double amount;
        private String date;
        private String id;
}
