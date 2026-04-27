package com.alezz.gold.repository;

import com.alezz.gold.model.VisitorCount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;

public interface VisitorCountRepository extends JpaRepository<VisitorCount, Long> {

    /**
     * Atomic upsert — inserts a new row or increments an existing one.
     * Safe under concurrent requests; no application-level locking needed.
     */
    @Modifying
    @Query(value = """
            INSERT INTO visitor_counts (visit_date, page, visits)
            VALUES (:date, :page, 1)
            ON DUPLICATE KEY UPDATE visits = visits + 1
            """, nativeQuery = true)
    void upsertIncrement(@Param("date") LocalDate date, @Param("page") String page);

    /** Total visits across all pages for a single calendar day. */
    @Query("SELECT COALESCE(SUM(v.visits), 0) FROM VisitorCount v WHERE v.visitDate = :date")
    long sumByDate(@Param("date") LocalDate date);

    /** All-time total visits across every page and day. */
    @Query("SELECT COALESCE(SUM(v.visits), 0) FROM VisitorCount v")
    long sumAll();
}
