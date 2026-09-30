package com.game.platform.transactionservice.dto.responses;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetBalanceResponse {
        private String userId;
        private BigDecimal balance;
        private String id;
}
