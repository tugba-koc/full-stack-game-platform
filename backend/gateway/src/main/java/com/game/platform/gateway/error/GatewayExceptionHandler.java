package com.game.platform.gateway.error;

import com.game.platform.common.error.ApiError;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Component;
import org.springframework.web.ErrorResponse;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebExceptionHandler;
import reactor.core.publisher.Mono;

@Component
@Order(-2)
public class GatewayExceptionHandler implements WebExceptionHandler {
    private static final Logger log = LoggerFactory.getLogger(GatewayExceptionHandler.class);
    private final ReactiveErrorWriter writer;

    public GatewayExceptionHandler(ReactiveErrorWriter writer) {
        this.writer = writer;
    }

    @Override
    public Mono<Void> handle(ServerWebExchange exchange, Throwable exception) {
        if (exchange.getResponse().isCommitted()) {
            return Mono.error(exception);
        }
        HttpStatusCode status = exception instanceof ErrorResponse errorResponse
                ? errorResponse.getStatusCode() : HttpStatus.INTERNAL_SERVER_ERROR;
        if (exception instanceof ErrorResponse errorResponse) {
            exchange.getResponse().getHeaders().putAll(errorResponse.getHeaders());
        }
        String message = "Request failed";
        if (status.is5xxServerError()) {
            message = "Something went wrong. Please try again.";
        } else if (exception instanceof ResponseStatusException responseStatus && responseStatus.getReason() != null) {
            message = responseStatus.getReason();
        }
        ApiError error = ApiError.create(status, message);
        if (status.is5xxServerError()) {
            log.error("Gateway request failed: code={}, errorId={}", error.code(), error.errorId(), exception);
        } else {
            log.warn("Gateway request rejected: code={}, errorId={}", error.code(), error.errorId());
        }
        return writer.write(exchange, status, error);
    }
}
