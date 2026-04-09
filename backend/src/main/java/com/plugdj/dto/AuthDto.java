package com.plugdj.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

public class AuthDto {

    @Getter @Setter
    public static class RegisterRequest {
        @NotBlank
        @Size(min = 3, max = 50)
        private String username;

        @NotBlank
        @Email
        private String email;

        @NotBlank
        @Size(min = 6)
        private String password;
    }

    @Getter @Setter
    public static class LoginRequest {
        @NotBlank
        @Email
        private String email;

        @NotBlank
        private String password;
    }

    @Getter @Setter
    public static class TokenResponse {
        private String accessToken;
        private String refreshToken;
        private String username;

        public TokenResponse(String accessToken, String refreshToken, String username) {
            this.accessToken = accessToken;
            this.refreshToken = refreshToken;
            this.username = username;
        }
    }
}
