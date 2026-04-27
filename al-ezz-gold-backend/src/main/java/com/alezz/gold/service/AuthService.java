package com.alezz.gold.service;

import com.alezz.gold.dto.LoginRequest;
import com.alezz.gold.dto.LoginResponse;
import com.alezz.gold.model.AdminUser;
import com.alezz.gold.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder     passwordEncoder;
    private final JwtService          jwtService;

    public LoginResponse login(LoginRequest request) {

        // 1. Find user by email
        AdminUser user = adminUserRepository.findByEmail(request.email())
                .orElseThrow(() -> {
                    log.warn("[Auth] No user found with email={}", request.email());
                    return new BadCredentialsException("No account found for this email");
                });

        // 2. Check account is active
        if (!user.getActive()) {
            log.warn("[Auth] Account is disabled  email={}", request.email());
            throw new BadCredentialsException("Account is disabled");
        }

        // 3. Verify password
        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            log.warn("[Auth] Wrong password  email={}", request.email());
            throw new BadCredentialsException("Incorrect password");
        }

        // 4. Update last login timestamp
        user.setLastLogin(LocalDateTime.now());
        adminUserRepository.save(user);

        // 5. Issue JWT
        String token = jwtService.generate(user.getEmail(), user.getRole().name());
        return new LoginResponse(token, user.getEmail(), user.getRole().name());
    }
}
