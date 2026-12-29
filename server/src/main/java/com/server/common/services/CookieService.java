package com.server.common.services;

import com.server.auth.dtos.LoginServiceResponse;
import com.server.auth.security.JwtConfig;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import java.time.Duration;

@RequiredArgsConstructor
@Service
public class CookieService {
    private final JwtConfig jwtConfig;

    public void setAuthCookie(
            HttpServletResponse httpServletResponse,
            LoginServiceResponse loginServiceResponse
    ) {
        ResponseCookie refreshTokenCookie = ResponseCookie.from("refresh_token", loginServiceResponse.getRefreshToken())
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(Duration.ofSeconds(Long.parseLong(jwtConfig.getRefreshTokenExpirationInSeconds())))
                .sameSite("Strict")
                .build();

        httpServletResponse.addHeader(HttpHeaders.SET_COOKIE, refreshTokenCookie.toString());
    }
}
