package com.game.platform.transactionservice.responsiblegaming;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RiskEngine {
        static final List<String> ALLOWED_ACTIONS = List.of("DISMISS", "BACK_TO_HOME");

        private final LossStreakRepository repository;
        private final ResponsibleGamingCopyService copyService;

        @Transactional(propagation = Propagation.MANDATORY)
        public RiskNotice recordOutcome(String userId, boolean won) {
                repository.createIfMissing(userId);
                LossStreak streak = repository.findForUpdate(userId)
                                .orElseThrow(() -> new IllegalStateException("Could not lock loss streak"));
                if (streak.getConsecutiveLosses() < 0 || streak.getConsecutiveLosses() > 2) {
                        throw new IllegalStateException("Invalid loss streak");
                }
                int count = won ? 0 : streak.getConsecutiveLosses() + 1;
                boolean showWarning = count == 3;
                streak.setConsecutiveLosses(showWarning ? 0 : count);
                repository.save(streak);
                if (!showWarning) {
                        return null;
                }
                return localNotice();
        }

        private RiskNotice localNotice() {
                var copy = ResponsibleGamingCopyService.localCopy();
                return new RiskNotice("NOTICE", List.of("THREE_CONSECUTIVE_LOSSES"), "SHOW_WARNING",
                                ALLOWED_ACTIONS, "en", copy.popup(), copy.source());
        }

        public RiskNotice generateCopy() {
                RiskNotice notice = localNotice();
                var copy = copyService.generateCopy();
                return new RiskNotice(notice.riskLevel(), notice.reasonCodes(), notice.enforcedAction(),
                                notice.allowedActions(), notice.locale(), copy.popup(), copy.source());
        }
}
