package com.alezz.gold.config;

import com.alezz.gold.model.AdminUser;
import com.alezz.gold.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds one default admin user on first startup when admin_users is empty.
 * Change the password immediately in production.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder     passwordEncoder;

    private static final String DEFAULT_EMAIL    = "admin@alezz.com";
    private static final String DEFAULT_PASSWORD = "admin123";

    @Override
    public void run(String... args) {
        if (adminUserRepository.count() > 0) {
            log.info("[Init] Admin users already exist — skipping seed.");
            return;
        }

        AdminUser admin = AdminUser.builder()
                .username("admin")
                .email(DEFAULT_EMAIL)
                .password(passwordEncoder.encode(DEFAULT_PASSWORD))
                .role(AdminUser.Role.SUPER_ADMIN)
                .active(true)
                .build();

        adminUserRepository.save(admin);

        log.warn("╔══════════════════════════════════════════╗");
        log.warn("║        DEFAULT ADMIN CREATED             ║");
        log.warn("║  Email:    {}               ║", DEFAULT_EMAIL);
        log.warn("║  Password: {}                       ║", DEFAULT_PASSWORD);
        log.warn("║  ⚠ Change password before production!   ║");
        log.warn("╚══════════════════════════════════════════╝");
    }
}
