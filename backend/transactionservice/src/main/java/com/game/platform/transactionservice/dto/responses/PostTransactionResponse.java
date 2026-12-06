package com.game.platform.transactionservice.dto.responses;

import com.game.platform.transactionservice.responsiblegaming.RiskNotice;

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
        private String gameId;
        private String date;
        private Double balance;
        private Double gameWinning;
        private RiskNotice responsibleGaming;
}
