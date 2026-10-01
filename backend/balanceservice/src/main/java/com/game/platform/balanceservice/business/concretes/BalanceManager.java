package com.game.platform.balanceservice.business.concretes;

import java.math.BigDecimal;
import org.springframework.beans.factory.annotation.Value;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.game.platform.balanceservice.business.abstracts.BalanceService;
import com.game.platform.balanceservice.dataAccess.abstracts.BalanceRepository;
import com.game.platform.balanceservice.dto.requests.PostBalanceRequest;
import com.game.platform.balanceservice.dto.responses.GetBalanceResponse;
import com.game.platform.balanceservice.dto.responses.PostBalanceResponse;
import com.game.platform.balanceservice.entities.concretes.Balance;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BalanceManager implements BalanceService {

        private final BalanceRepository balanceRepository;

        @Value("${app.initialBalanceAmount}")
        private String initialBalanceAmount;

        @Override
        @Transactional(readOnly = true)
        public GetBalanceResponse getBalance(String userId) {
                BigDecimal amount = balanceRepository.findByUserId(userId)
                                .map(Balance::getBalance)
                                .orElse(new BigDecimal(initialBalanceAmount));

                return GetBalanceResponse.builder()
                                .userId(userId)
                                .balance(amount)
                                .build();
        }

        @Override
        @Transactional
        public PostBalanceResponse postBalance(String userId, PostBalanceRequest request) {
                Balance balance = balanceRepository.findByUserId(userId)
                                .orElseGet(() -> Balance.builder()
                                                .userId(userId)
                                                .balance(new BigDecimal(initialBalanceAmount))
                                                .build());

                balance.setBalance(balance.getBalance().add(request.getAmount()));
                Balance savedBalance = balanceRepository.save(balance);

                return PostBalanceResponse.builder()
                                .userId(savedBalance.getUserId())
                                .amount(savedBalance.getBalance())
                                .build();
        }
}
