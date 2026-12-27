package com.game.platform.communityservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Import;
import com.game.platform.common.error.GlobalExceptionHandler;

@SpringBootApplication
@Import(GlobalExceptionHandler.class)
public class CommunityserviceApplication {
        public static void main(String[] args) {
                SpringApplication.run(CommunityserviceApplication.class, args);
        }
}