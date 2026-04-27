package com.alezz.gold.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

/**
 * Tracks daily page visit counts.
 *
 * One row per (visitDate, page) pair.
 * page = "/" for the home page, "/shop", "/branches", etc.
 * page = "*" (or null) can be used for a site-wide daily total.
 */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
    name = "visitor_counts",
    uniqueConstraints = @UniqueConstraint(columnNames = {"visit_date", "page"})
)
public class VisitorCount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** The calendar day this count belongs to. */
    @Column(name = "visit_date", nullable = false)
    private LocalDate visitDate;

    /**
     * The page path being counted.
     * Examples: "/", "/shop", "/branches".
     * Use "*" for a site-wide aggregate row.
     */
    @Column(nullable = false, length = 120)
    private String page;

    /** Number of visits recorded for this date + page combination. */
    @Builder.Default
    @Column(nullable = false)
    private Long visits = 0L;

    // ── Helper ────────────────────────────────────────────────

    public void increment() {
        this.visits = (this.visits == null ? 0L : this.visits) + 1L;
    }
}
