package com.alezz.gold.security;

import com.alezz.gold.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest  request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain         chain)
            throws ServletException, IOException {

        String method = request.getMethod();
        String path   = request.getRequestURI();
        String header = request.getHeader("Authorization");

        // ── No token: pass through (Security rules decide if auth is required) ──
        if (header == null || !header.startsWith("Bearer ")) {
            log.debug("[JWT] ► {} {} | No Bearer token", method, path);
            chain.doFilter(request, response);
            return;
        }

        String token = header.substring(7); // strip "Bearer "

        log.debug("[JWT] ► {} {} | Token: {}…", method, path,
                token.length() > 20 ? token.substring(0, 20) : token);

        // ── Invalid / expired token ───────────────────────────────────────────
        if (!jwtService.isValid(token)) {
            log.warn("[JWT] ✗ Rejected invalid token on {} {}", method, path);
            chain.doFilter(request, response);
            return;
        }

        // ── Valid token: populate SecurityContext ────────────────────────────
        String email = jwtService.extractEmail(token);
        String role  = jwtService.extractRole(token);

        log.debug("[JWT] ✓ Authenticated  email={}  role={}  path={}", email, role, path);

        var auth = new UsernamePasswordAuthenticationToken(
                email,
                null,
                List.of(new SimpleGrantedAuthority("ROLE_" + role))
        );
        SecurityContextHolder.getContext().setAuthentication(auth);

        chain.doFilter(request, response);
    }
}
