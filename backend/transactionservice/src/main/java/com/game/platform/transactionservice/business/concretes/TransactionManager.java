package com.game.platform.transactionservice.business.concretes;

import java.math.BigDecimal;
import java.util.List;
import java.util.function.Supplier;

import io.github.resilience4j.circuitbreaker.CallNotPermittedException;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.server.ResponseStatusException;

import com.game.platform.transactionservice.business.abstracts.TransactionService;
import com.game.platform.transactionservice.business.concretes.enums.Games;
import com.game.platform.transactionservice.dataAccess.abstracts.TransactionRepository;
import com.game.platform.transactionservice.dto.requests.PostBalanceRequest;
import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
import com.game.platform.transactionservice.dto.responses.GetBalanceResponse;
import com.game.platform.transactionservice.dto.responses.PostBalanceResponse;
import com.game.platform.transactionservice.dto.responses.PostTransactionResponse;
import com.game.platform.transactionservice.dto.responses.UserProfileResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionItemResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionPageResponse;
import com.game.platform.transactionservice.entities.concretes.Transaction;
import com.game.platform.transactionservice.security.JwtTokenProvider;
import com.game.platform.transactionservice.notification.WinEvent;
import com.game.platform.transactionservice.notification.WinEventRepository;
import com.game.platform.transactionservice.responsiblegaming.RiskEngine;
import com.game.platform.transactionservice.responsiblegaming.RiskNotice;

import lombok.extern.slf4j.Slf4j;

@Service("transactionsManager")
@Slf4j
public class TransactionManager implements TransactionService {
        private static final int MAX_PAGE_SIZE = 15;
        private static final double CHART_LOTTO_FEE = 5.0;
        private static final double CHART_OTHER_FEE = 1.0;

        @Autowired
        private TransactionRepository transactionRepository;

        @Autowired
        private JwtTokenProvider jwtTokenProvider;

        @Autowired
        private WinEventRepository winEventRepository;

        @Autowired
        private RiskEngine riskEngine;

        @Autowired
        @Qualifier("balanceServiceWebClient")
        private WebClient balanceServiceWebClient;

        @Autowired
        @Qualifier("userServiceWebClient")
        private WebClient userServiceWebClient;

        @Autowired
        private CircuitBreakerRegistry circuitBreakerRegistry;

        @Value("${app.lottoRoyale.lottoRoyaleGameId}")
        private String lottoRoyaleGameId;

        @Value("${app.lottoRoyale.lottoRoyaleWinningAmount}")
        private Double lottoRoyaleWinningAmount;

        @Value("${app.lottoRoyale.lottoRoyaleFee}")
        private Double lottoRoyaleFee;

        @Value("${app.lottoRoyale.lottoRoyaleWinningProbability}")
        private Double lottoRoyaleWinningProbability;

        @Override
        public TransactionResponse getTransactionAsc(String authorizationHeader) {
                String userId = requireUserId(authorizationHeader);
                List<Transaction> transactions = transactionRepository.findByUserIdOrderByDateAsc(userId);
                return buildTransactionResponse(userId, transactions);
        }

        @Override
        public TransactionResponse getTransactionDesc(String authorizationHeader) {
                String userId = requireUserId(authorizationHeader);
                List<Transaction> transactions = transactionRepository.findByUserIdOrderByDateDesc(userId);
                return buildTransactionResponse(userId, transactions);
        }

        @Override
        @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
        public TransactionPageResponse getTransactionPage(String authorizationHeader, int page, int size,
                        String order, boolean includeBalanceContext) {
                if (size < 1 || size > MAX_PAGE_SIZE || page < 0 || page > Integer.MAX_VALUE / size) {
                        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid page or page size");
                }
                Sort.Direction direction;
                if ("asc".equalsIgnoreCase(order)) {
                        direction = Sort.Direction.ASC;
                } else if ("desc".equalsIgnoreCase(order)) {
                        direction = Sort.Direction.DESC;
                } else {
                        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid transaction order");
                }
                String userId = requireUserId(authorizationHeader);
                Page<Transaction> result = transactionRepository.findByUserId(userId,
                                PageRequest.of(page, size, Sort.by(direction, "date", "id")));
                List<Transaction> items = result.getContent();
                Double subsequentNetChange = null;
                if (includeBalanceContext) {
                        if (items.isEmpty()) {
                                subsequentNetChange = 0.0;
                        } else {
                                Transaction newest = direction.isAscending() ? items.get(items.size() - 1) : items.get(0);
                                subsequentNetChange = transactionRepository.sumNetChangeAfter(userId,
                                                newest.getDate(), newest.getId(), lottoRoyaleGameId,
                                                CHART_LOTTO_FEE, CHART_OTHER_FEE);
                        }
                }
                return new TransactionPageResponse(
                                buildTransactionResponse(userId, items).getTransaction(),
                                result.getNumber(), result.getSize(), result.getTotalElements(), result.getTotalPages(),
                                transactionRepository.countByUserIdAndGameWinningGreaterThan(userId, 0.0),
                                transactionRepository.findMaxWinningByUserId(userId),
                                subsequentNetChange);
        }

        private TransactionResponse buildTransactionResponse(String userId, List<Transaction> transactions) {

                List<TransactionItemResponse> items = transactions
                                .stream()
                                .map(transaction -> TransactionItemResponse.builder()
                                                .id(transaction.getId())
                                                .description(lottoRoyaleGameId.equals(transaction.getGameId())
                                                                ? Games.LOTTO_ROYALE.name()
                                                                : "UNKNOWN")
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
        @Transactional
        public PostTransactionResponse postTransaction(
                        PostTransactionRequest postTransactionRequest,
                        String authorizationHeader) {

                log.info("Received post transaction request: {}", postTransactionRequest);
                String userId = requireUserId(authorizationHeader);
                String winnerEmail = jwtTokenProvider.getEmailFromAuthorizationHeader(authorizationHeader);
                if (winnerEmail == null || winnerEmail.isBlank() || winnerEmail.contains("\n")
                                || winnerEmail.contains("\r")) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing user email");
                }

                log.info("lottoRoyaleGameId: {}", lottoRoyaleGameId);
                log.info("Post transaction request contains game ID: {}", postTransactionRequest.getGameId());

                BigDecimal gamePrice = lottoRoyaleGameId.equals(postTransactionRequest.getGameId())
                                ? BigDecimal.valueOf(lottoRoyaleFee)
                                : BigDecimal.ONE;
                log.info("Calculated game price: {}", gamePrice);

                String getBalanceUrl = "/api/v1/balance";

                GetBalanceResponse balanceResponse = executeRemoteCall(
                                "balanceServiceCircuitBreaker",
                                () -> balanceServiceWebClient.get()
                                                .uri(uriBuilder -> uriBuilder.path(getBalanceUrl).build())
                                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                                .retrieve()
                                                .bodyToMono(GetBalanceResponse.class)
                                                .block());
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

                double gameWinning = Math.random() < lottoRoyaleWinningProbability ? lottoRoyaleWinningAmount : 0.0;
                double deduction = gamePrice.doubleValue();
                double balanceChange = gameWinning - deduction;
                String winnerName = null;
                if (gameWinning > 0) {
                        UserProfileResponse profile = executeRemoteCall(
                                        "userServiceCircuitBreaker",
                                        () -> userServiceWebClient.get()
                                                        .uri("/api/auth/user/user-info")
                                                        .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                                        .retrieve()
                                                        .bodyToMono(UserProfileResponse.class)
                                                        .block());
                        if (profile == null || profile.firstName() == null || profile.firstName().isBlank()
                                        || profile.lastName() == null || profile.lastName().isBlank()) {
                                throw new IllegalStateException("Could not retrieve winner's name");
                        }
                        winnerName = profile.firstName().trim() + " " + profile.lastName().trim();
                }

                RiskNotice notice = riskEngine.recordOutcome(userId, gameWinning > 0);

                Transaction transaction = Transaction.builder()
                                .gameId(postTransactionRequest.getGameId())
                                .date(postTransactionRequest.getDate())
                                .userId(userId)
                                .gameWinning(gameWinning)
                                .responsibleGamingWarning(notice != null)
                                .build();

                transactionRepository.save(transaction);

                PostBalanceRequest balanceRequest = PostBalanceRequest.builder()
                                .amount(BigDecimal.valueOf(balanceChange))
                                .build();

                PostBalanceResponse response = executeRemoteCall(
                                "balanceServiceCircuitBreaker",
                                () -> balanceServiceWebClient.post()
                                                .uri(uriBuilder -> uriBuilder.path(getBalanceUrl + "/post").build())
                                                .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                                                .bodyValue(balanceRequest)
                                                .retrieve()
                                                .bodyToMono(PostBalanceResponse.class)
                                                .block());

                if (gameWinning > 0) {
                        String gameName = lottoRoyaleGameId.equals(postTransactionRequest.getGameId())
                                        ? "Lotto Royale" : "game " + postTransactionRequest.getGameId();
                        winEventRepository.save(new WinEvent(transaction.getId(), winnerEmail, winnerName, gameName));
                }

                return PostTransactionResponse.builder()
                                .id(transaction.getId())
                                .gameId(transaction.getGameId())
                                .date(transaction.getDate())
                                .balance(response.getAmount().doubleValue())
                                .gameWinning(gameWinning)
                                .responsibleGaming(notice)
                                .build();
        }

        @Override
        public RiskNotice getResponsibleGamingNotice(String transactionId, String authorizationHeader) {
                String userId = requireUserId(authorizationHeader);
                transactionRepository.findByIdAndUserId(transactionId, userId)
                                .filter(item -> Boolean.TRUE.equals(item.getResponsibleGamingWarning()))
                                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                                                "Responsible-gaming notice not found"));
                return riskEngine.generateCopy();
        }

        private String requireUserId(String authorizationHeader) {
                String userId = jwtTokenProvider.getUserIdFromAuthorizationHeader(authorizationHeader);
                if (userId == null || userId.isBlank()) {
                        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or invalid bearer token");
                }
                return userId;
        }

        private <T> T executeRemoteCall(String circuitBreakerName, Supplier<T> remoteCall) {
                try {
                        return circuitBreakerRegistry.circuitBreaker(circuitBreakerName).executeSupplier(remoteCall);
                } catch (CallNotPermittedException exception) {
                        throw new ResponseStatusException(
                                        HttpStatus.SERVICE_UNAVAILABLE,
                                        "Dependent service is temporarily unavailable",
                                        exception);
                }
        }

}
