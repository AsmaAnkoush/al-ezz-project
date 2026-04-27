package com.alezz.gold.controller;

import com.alezz.gold.model.GoldPrice;
import com.alezz.gold.repository.GoldPriceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * GET /api/prices → per-gram price for each configured karat in ILS, USD, JOD.
 *
 * Response shape:
 * {
 *   "24": { "ILS": 357.42, "USD": 96.11, "JOD": 68.23 },
 *   "21": { "ILS": 312.75, "USD": 84.10, "JOD": 59.70 },
 *   ...
 * }
 */
@RestController
@RequestMapping("/api/prices")
@RequiredArgsConstructor
public class PriceController {

    private final GoldPriceRepository goldPriceRepository;

    @GetMapping
    public ResponseEntity<Map<Integer, Map<String, BigDecimal>>> getPrices() {
        Map<Integer, Map<String, BigDecimal>> result = new LinkedHashMap<>();
        for (GoldPrice gp : goldPriceRepository.findAll()) {
            result.put(gp.getKarat(), Map.of(
                    "ILS", gp.getPricePerGramILS(),
                    "USD", gp.getPricePerGramUSD(),
                    "JOD", gp.getPricePerGramJOD()
            ));
        }
        return ResponseEntity.ok(result);
    }
}
