package com.game.platform.transactionservice.business.concretes;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.game.platform.transactionservice.business.abstracts.TransactionService;
import com.game.platform.transactionservice.business.abstracts.UserValidationService;
import com.game.platform.transactionservice.dataAccess.abstracts.TransactionRepository;
import com.game.platform.transactionservice.dto.requests.PostBalanceRequest;
import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
import com.game.platform.transactionservice.dto.responses.PostBalanceResponse;
import com.game.platform.transactionservice.dto.responses.PostTransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionItemResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionResponse;
import com.game.platform.transactionservice.entities.concretes.Transaction;

import lombok.extern.slf4j.Slf4j;

@Service("transactionsManager")
@Slf4j
public class TransactionManager implements TransactionService {

        @Autowired
        private TransactionRepository transactionRepository;

        @Autowired
        private UserValidationService userValidationService;

        @Autowired
        @Qualifier("balanceServiceWebClient")
        private WebClient balanceServiceWebClient;

        @Override
        public TransactionResponse getTransaction() {
                TransactionItemResponse item = TransactionItemResponse.builder()
                                .description("Test Transaction")
                                .amount(100.0)
                                .date("2024-06-01")
                                .id("123e4567-e89b-12d3-a456-426614174000")
                                .build();

                return TransactionResponse.builder()
                                .transaction(List.of(item))
                                .userId("123e4567-e89b-12d3-a456-426614174000")
                                .build();
        }

        @Override
        public PostTransactionResponse postTransaction(
                        PostTransactionRequest postTransactionRequest,
                        String authorizationHeader) {

                log.info("Received post transaction request: {}", postTransactionRequest);
                String userId = userValidationService.getUserIdFromToken(authorizationHeader);

                double gameWinning = Math.random() < 0.2 ? 100.0 : 0.0;
                double deduction = "lotto-royale".equals(postTransactionRequest.getGameId()) ? 5.0 : 1.0;
                double balanceChange = gameWinning - deduction;

                Transaction transaction = Transaction.builder()
                                .gameId(postTransactionRequest.getGameId())
                                .date(postTransactionRequest.getDate())
                                .userId(userId)
                                .gameWinning(gameWinning)
                                .build();

                transactionRepository.save(transaction);

                PostBalanceRequest balanceRequest = PostBalanceRequest.builder()
                                .amount(BigDecimal.valueOf(balanceChange))
                                .build();

                PostBalanceResponse response = balanceServiceWebClient.post()
                                .uri(uriBuilder -> uriBuilder
                                                .path("/api/v1/balance/post")
                                                .build())
                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                .bodyValue(balanceRequest)
                                .retrieve()
                                .bodyToMono(PostBalanceResponse.class)
                                .block();

                return PostTransactionResponse.builder()
                                .id(transaction.getId())
                                .gameId(transaction.getGameId())
                                .date(transaction.getDate())
                                .balance(response.getAmount().doubleValue())
                                .gameWinning(gameWinning)
                                .build();
        }

}
