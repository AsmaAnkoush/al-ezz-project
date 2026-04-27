package com.alezz.gold.repository;

import com.alezz.gold.model.CurrencyPrice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CurrencyPriceRepository extends JpaRepository<CurrencyPrice, Long> {
}
