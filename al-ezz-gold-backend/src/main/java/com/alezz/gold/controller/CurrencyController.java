package com.alezz.gold.controller;

import com.alezz.gold.repository.CurrencyPriceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * GET /api/currency → all exchange rates stored in the database.
 *
 * Response shape:
 * {
 *   "USD_ILS": 3.720000,
 *   "USD_JOD": 0.710000
 * }
 *
 * Returns an empty map when no rates have been configured.
 */
@RestController
@RequestMapping("/api/currency")
@RequiredArgsConstructor
public class CurrencyController {

    private final CurrencyPriceRepository currencyPriceRepository;

    @GetMapping
    public ResponseEntity<Map<String, BigDecimal>> getRates() {
        Map<String, BigDecimal> result = new LinkedHashMap<>();
        currencyPriceRepository.findAll().forEach(cp ->
                result.put(cp.getBaseCurrency() + "_" + cp.getTargetCurrency(), cp.getRate())
        );
        return ResponseEntity.ok(result);
    }
}
