package com.game.platform.communityservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration;
import org.springframework.context.annotation.Import;
import com.game.platform.common.error.GlobalExceptionHandler;

@SpringBootApplication(exclude = UserDetailsServiceAutoConfiguration.class)
@Import(GlobalExceptionHandler.class)
public class CommunityserviceApplication {
        public static void main(String[] args) {
                SpringApplication.run(CommunityserviceApplication.class, args);
        }
}