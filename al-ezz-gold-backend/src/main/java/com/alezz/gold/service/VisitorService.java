package com.alezz.gold.service;

import com.alezz.gold.repository.VisitorCountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class VisitorService {

    private final VisitorCountRepository repository;

    @Transactional
    public void increment(String page) {
        String safePage = (page == null || page.isBlank()) ? "/"
                : page.substring(0, Math.min(page.length(), 120));
        repository.upsertIncrement(LocalDate.now(), safePage);
    }

    public Map<String, Long> getCounts() {
        return Map.of(
                "today", repository.sumByDate(LocalDate.now()),
                "total", repository.sumAll()
        );
    }
}
