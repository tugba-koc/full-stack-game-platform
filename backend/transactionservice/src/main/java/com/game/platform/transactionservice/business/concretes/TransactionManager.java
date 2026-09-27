package com.game.platform.transactionservice.business.concretes;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.game.platform.transactionservice.business.abstracts.TransactionService;
import com.game.platform.transactionservice.business.abstracts.UserValidationService;
import com.game.platform.transactionservice.dataAccess.abstracts.TransactionRepository;
import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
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
        public PostTransactionResponse postTransaction(PostTransactionRequest postTransactionRequest) {

                log.info("Received post transaction request: {}", postTransactionRequest);
                
                String gameId = postTransactionRequest.getGameId();

                boolean isUserExist = userValidationService.isUserExist(gameId);

                log.info("User validation result for userId {}: {}", userId, isUserExist);

                if (!isUserExist) {
                        log.error("User with id " + userId + " not found.");
                        throw new RuntimeException("User with id " + userId + " not found.");
                }

                Transaction transaction = Transaction.builder()
                                .description(postTransactionRequest.getDescription())
                                .amount(postTransactionRequest.getAmount())
                                .date(postTransactionRequest.getDate())
                                .userId(userId)
                                .build();

                transactionRepository.save(transaction);

                return PostTransactionResponse.builder()
                                .id(transaction.getId())
                                .description(transaction.getDescription())
                                .amount(transaction.getAmount())
                                .date(transaction.getDate())
                                .build();
        }

}
