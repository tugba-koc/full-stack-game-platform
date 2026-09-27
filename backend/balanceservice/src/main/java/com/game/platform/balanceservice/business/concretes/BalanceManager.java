package com.game.platform.balanceservice.business.concretes;

import java.math.BigDecimal;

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

        @Override
        @Transactional(readOnly = true)
        public GetBalanceResponse getBalance(String userId) {
                BigDecimal amount = balanceRepository.findByUserId(userId)
                                .map(Balance::getAmount)
                                .orElse(BigDecimal.ZERO);

                return GetBalanceResponse.builder()
                                .userId(userId)
                                .amount(amount)
                                .build();
        }

        @Override
        @Transactional
        public PostBalanceResponse postBalance(PostBalanceRequest request) {
                Balance balance = balanceRepository.findByUserId(request.getUserId())
                                .orElseGet(() -> Balance.builder()
                                                .userId(request.getUserId())
                                                .amount(BigDecimal.ZERO)
                                                .build());

                balance.setAmount(balance.getAmount().add(request.getAmount()));
                Balance savedBalance = balanceRepository.save(balance);

                return PostBalanceResponse.builder()
                                .id(savedBalance.getId())
                                .userId(savedBalance.getUserId())
                                .amount(savedBalance.getAmount())
                                .build();
        }
}
