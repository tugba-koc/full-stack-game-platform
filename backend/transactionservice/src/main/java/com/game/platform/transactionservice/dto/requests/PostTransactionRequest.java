package com.game.platform.transactionservice.dto.requests;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostTransactionRequest {
        private String userId;
        private String description;
        private Double amount;
        private String date;
}
