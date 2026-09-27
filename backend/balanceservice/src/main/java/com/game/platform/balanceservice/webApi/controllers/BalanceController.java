package com.game.platform.balanceservice.webApi.controllers;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/api/v1/balance")
@AllArgsConstructor
public class BalanceController {
    private TransactionService transactionService;

    @GetMapping
    @CrossOrigin(exposedHeaders = {"Access-Control-Allow-Origin", "Access-Control-Allow-Credentials"})
    public ResponseEntity<TransactionResponse> getTransaction() {
        return ResponseEntity.ok(transactionService.getTransaction());
    }

    @PostMapping("/post")
    public ResponseEntity<PostTransactionResponse> postTransaction(@Valid @RequestBody PostTransactionRequest postTransactionRequest) {
        return ResponseEntity.ok(transactionService.postTransaction(postTransactionRequest));
    }
    
}
