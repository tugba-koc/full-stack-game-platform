package com.game.platform.userservice.business.dto.requests;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(description = "User registration request")
public class UserRegisterRequest {
    
    @NotBlank(message = "Email is required")
    @NotNull(message = "Email must not be null")
    @NotEmpty(message = "Email must not be empty")
    @Email(message = "Email should be valid")
    @Schema(
            description = "User email address",
            example = "user@example.com",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String email;

    @NotBlank(message = "Password is required")
    @NotNull(message = "Password must not be null")
    @NotEmpty(message = "Password must not be empty")
    @Size(min = 6, message = "Password must be at least 6 characters long")
    @Schema(
            description = "User password (minimum 6 characters)",
            example = "password123",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String password;

    @NotBlank(message = "First name is required")
    @NotNull(message = "First name must not be null")
    @NotEmpty(message = "First name must not be empty")
    @Schema(
            description = "User first name",
            example = "John",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String firstName;

    @NotBlank(message = "Last name is required")
    @NotNull(message = "Last name must not be null")
    @NotEmpty(message = "Last name must not be empty")
    @Schema(
            description = "User last name",
            example = "Doe",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String lastName;

    @NotBlank(message = "RequestId is required")
    @NotNull(message = "RequestId must not be null")
    @NotEmpty(message = "RequestId must not be empty")
    @Schema(
            description = "Unique request identifier for tracking",
            example = "req-12345-67890",
            requiredMode = Schema.RequiredMode.REQUIRED
    )
    private String requestId;
}