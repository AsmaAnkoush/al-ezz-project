package com.alezz.gold.controller;

import com.alezz.gold.service.ImageWatermarkService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/admin/images")
@RequiredArgsConstructor
public class ImageController {

    private final ImageWatermarkService watermarkService;

    @PostMapping("/upload")
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(new ErrorBody("No file selected"));
        }
        try {
            String url = watermarkService.uploadWithWatermark(file);
            return ResponseEntity.ok(Map.of("url", url));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new ErrorBody(e.getMessage()));
        } catch (IOException e) {
            log.error("Image upload failed", e);
            return ResponseEntity.internalServerError().body(new ErrorBody("Upload failed — please try again"));
        }
    }

    record ErrorBody(String error) {}
}
