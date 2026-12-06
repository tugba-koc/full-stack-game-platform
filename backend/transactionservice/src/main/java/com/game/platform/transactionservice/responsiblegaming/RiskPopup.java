package com.game.platform.transactionservice.responsiblegaming;

import java.util.List;

public record RiskPopup(String title, String body, List<String> supportSuggestions) {
}
