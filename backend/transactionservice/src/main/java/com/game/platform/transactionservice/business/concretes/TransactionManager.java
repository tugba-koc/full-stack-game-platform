package com.game.platform.transactionservice.business.concretes;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.server.ResponseStatusException;

import com.game.platform.transactionservice.business.abstracts.TransactionService;
import com.game.platform.transactionservice.dataAccess.abstracts.TransactionRepository;
import com.game.platform.transactionservice.dto.requests.PostBalanceRequest;
import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
import com.game.platform.transactionservice.dto.responses.GetBalanceResponse;
import com.game.platform.transactionservice.dto.responses.PostBalanceResponse;
import com.game.platform.transactionservice.dto.responses.PostTransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionItemResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionResponse;
import com.game.platform.transactionservice.entities.concretes.Transaction;
import com.game.platform.transactionservice.security.JwtTokenProvider;

import lombok.extern.slf4j.Slf4j;

@Service("transactionsManager")
@Slf4j
public class TransactionManager implements TransactionService {

        @Autowired
        private TransactionRepository transactionRepository;

        @Autowired
        private JwtTokenProvider jwtTokenProvider;

        @Autowired
        @Qualifier("balanceServiceWebClient")
        private WebClient balanceServiceWebClient;

        @Override
        public TransactionResponse getTransaction(String authorizationHeader) {
                String userId = requireUserId(authorizationHeader);

                List<TransactionItemResponse> items = transactionRepository.findByUserIdOrderByDateDesc(userId)
                                .stream()
                                .map(transaction -> TransactionItemResponse.builder()
                                                .id(transaction.getId())
                                                .description(transaction.getGameId())
                                                .amount(transaction.getGameWinning())
                                                .date(transaction.getDate())
                                                .build())
                                .toList();

                return TransactionResponse.builder()
                                .transaction(items)
                                .userId(userId)
                                .build();
        }

        @Override
        public PostTransactionResponse postTransaction(
                        PostTransactionRequest postTransactionRequest,
                        String authorizationHeader) {

                log.info("Received post transaction request: {}", postTransactionRequest);
                String userId = requireUserId(authorizationHeader);

                BigDecimal gamePrice = "lotto-royale".equals(postTransactionRequest.getGameId())
                                ? BigDecimal.valueOf(5)
                                : BigDecimal.ONE;
                log.info("Calculated game price: {}", gamePrice);

                GetBalanceResponse balanceResponse = balanceServiceWebClient.get()
                                .uri(uriBuilder -> uriBuilder
                                                .path("/api/v1/balance")
                                                .build())
                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                .retrieve()
                                .bodyToMono(GetBalanceResponse.class)
                                .block();
                log.info("Retrieved user balance: {}", balanceResponse.getBalance());

                if (balanceResponse == null || balanceResponse.getBalance() == null) {
                        log.error("Could not retrieve user balance");
                        throw new IllegalStateException("Could not retrieve user balance");
                }
                if (balanceResponse.getBalance().compareTo(gamePrice) < 0) {
                        log.error("Insufficient balance: required={}, available={}", gamePrice,
                                        balanceResponse.getBalance());
                        throw new IllegalArgumentException("Insufficient balance");
                }
                log.info("User has sufficient balance: {}", balanceResponse.getBalance());

                double gameWinning = Math.random() < 0.2 ? 100.0 : 0.0;
                log.info("Calculated game winning: {}", gameWinning);
                double deduction = gamePrice.doubleValue();
                log.info("Calculated deduction: {}", deduction);
                double balanceChange = gameWinning - deduction;
                log.info("Calculated balance change: {}", balanceChange);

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

        private String requireUserId(String authorizationHeader) {
                String userId = jwtTokenProvider.getUserIdFromAuthorizationHeader(authorizationHeader);
                if (userId == null || userId.isBlank()) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }
                return userId;
        }

}
