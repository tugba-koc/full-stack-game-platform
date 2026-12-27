package com.game.platform.transactionservice.webApi.controllers;

import org.springframework.http.ResponseEntity;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.game.platform.transactionservice.business.abstracts.TransactionService;
import com.game.platform.transactionservice.dto.requests.PostTransactionRequest;
import com.game.platform.transactionservice.dto.responses.PostTransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionResponse;
import com.game.platform.transactionservice.dto.responses.transactionResponse.TransactionPageResponse;
import com.game.platform.transactionservice.responsiblegaming.RiskNotice;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.HttpHeaders;

@RestController
@RequestMapping("/api/v1/transaction")
@AllArgsConstructor
@Slf4j
public class TransactionController {
    private TransactionService transactionService;
    @GetMapping
    @CrossOrigin(exposedHeaders = { "Access-Control-Allow-Origin", "Access-Control-Allow-Credentials" })
    public ResponseEntity<TransactionResponse> getTransaction(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorizationHeader) {
        return ResponseEntity.ok(transactionService.getTransactionDesc(authorizationHeader));
    }

    @GetMapping("/asc")
    public ResponseEntity<TransactionResponse> getTransactionAsc(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorizationHeader) {
        return ResponseEntity.ok(transactionService.getTransactionAsc(authorizationHeader));
    }

    @GetMapping("/desc")
    public ResponseEntity<TransactionResponse> getTransactionDesc(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorizationHeader) {
        return ResponseEntity.ok(transactionService.getTransactionDesc(authorizationHeader));
    }

    @GetMapping("/page")
    public ResponseEntity<TransactionPageResponse> getTransactionPage(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorizationHeader,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size,
            @RequestParam(defaultValue = "desc") String order,
            @RequestParam(defaultValue = "false") boolean includeBalanceContext) {
        return ResponseEntity.ok(transactionService.getTransactionPage(
                authorizationHeader, page, size, order, includeBalanceContext));
    }

    @PostMapping
    public ResponseEntity<PostTransactionResponse> postTransaction(
            @Valid @RequestBody PostTransactionRequest postTransactionRequest,
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorizationHeader) {
        log.info("Received post transaction request: {}", postTransactionRequest);
        return ResponseEntity.ok(transactionService.postTransaction(postTransactionRequest, authorizationHeader));
    }

    @PostMapping("/{transactionId}/responsible-gaming")
    public ResponseEntity<RiskNotice> getResponsibleGamingNotice(
            @PathVariable String transactionId,
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorizationHeader) {
        return ResponseEntity.ok(transactionService.getResponsibleGamingNotice(transactionId, authorizationHeader));
    }

}
