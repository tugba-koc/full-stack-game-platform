package com.game.platform.transactionservice.dto.responses.transactionResponse;

import java.util.List;

public record TransactionPageResponse(
                List<TransactionItemResponse> transaction,
                int page,
                int size,
                long totalElements,
                int totalPages,
                long totalWins,
                double maxWinning,
                Double subsequentNetChange) {
}
