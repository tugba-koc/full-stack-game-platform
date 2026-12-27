package com.game.platform.balanceservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Import;
import com.game.platform.common.error.GlobalExceptionHandler;

@SpringBootApplication
@Import(GlobalExceptionHandler.class)
public class BalanceserviceApplication {

	public static void main(String[] args) {
		SpringApplication.run(BalanceserviceApplication.class, args);
	}

}
