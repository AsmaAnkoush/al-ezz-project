package com.alezz.gold.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "admin_users")
public class AdminUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 60)
    private String username;

    /** BCrypt-hashed password — never stored in plain text. */
    @JsonIgnore
    @Column(nullable = false)
    private String password;

    @Column(unique = true, length = 120)
    private String email;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    @Column(nullable = false)
    private Role role = Role.ADMIN;

    @Builder.Default
    @Column(nullable = false)
    private Boolean active = true;

    // ── Audit ─────────────────────────────────────────────────

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime lastLogin;

    @PrePersist
    private void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // ── Enum ──────────────────────────────────────────────────

    public enum Role {
        ADMIN,
        SUPER_ADMIN
    }
}
