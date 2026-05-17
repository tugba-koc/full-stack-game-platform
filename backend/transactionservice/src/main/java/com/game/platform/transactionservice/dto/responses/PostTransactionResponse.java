package com.game.platform.transactionservice.dto.responses;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PostTransactionResponse {
        private String id;
        private String userId;
        private String description;
        private Double amount;
        private String date;
}
