package com.alezz.gold.controller;

import com.alezz.gold.service.VisitorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/visit")
@RequiredArgsConstructor
public class VisitorController {

    private final VisitorService visitorService;

    /** Called by the frontend on each page load (once per session). */
    @PostMapping
    public ResponseEntity<Void> increment(
            @RequestParam(defaultValue = "/") String page) {
        visitorService.increment(page);
        return ResponseEntity.noContent().build();
    }

    /** Returns today's and all-time visit totals. */
    @GetMapping
    public ResponseEntity<Map<String, Long>> counts() {
        return ResponseEntity.ok(visitorService.getCounts());
    }
}
