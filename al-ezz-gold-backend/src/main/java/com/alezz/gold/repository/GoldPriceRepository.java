package com.alezz.gold.repository;

import com.alezz.gold.model.GoldPrice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GoldPriceRepository extends JpaRepository<GoldPrice, Long> {

    Optional<GoldPrice> findByKarat(Integer karat);

    boolean existsByKarat(Integer karat);
}
