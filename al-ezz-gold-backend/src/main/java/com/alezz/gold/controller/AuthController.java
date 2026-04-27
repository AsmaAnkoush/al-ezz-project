package com.alezz.gold.controller;

import com.alezz.gold.dto.LoginRequest;
import com.alezz.gold.dto.LoginResponse;
import com.alezz.gold.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5174")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        log.info("[Auth] ► Login request received — email={}", request.email());

        try {
            LoginResponse response = authService.login(request);
            log.info("[Auth] ✓ Login SUCCESS — email={}", request.email());
            return ResponseEntity.ok(response);

        } catch (BadCredentialsException e) {
            log.warn("[Auth] ✗ Login FAILED — email={} reason={}", request.email(), e.getMessage());
            return ResponseEntity.status(401).body(new ErrorBody(e.getMessage()));
        }
    }

    record ErrorBody(String error) {}
}
