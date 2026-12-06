package com.game.platform.transactionservice.responsiblegaming;

import java.util.List;

public record RiskNotice(String riskLevel, List<String> reasonCodes, String enforcedAction,
                List<String> allowedActions, String locale, RiskPopup popup, String messageSource) {
}
