package com.alezz.gold.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.font.TextAttribute;
import java.awt.font.TextLayout;
import java.awt.geom.Rectangle2D;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.AttributedString;
import java.util.UUID;

@Slf4j
@Service
public class ImageWatermarkService {

    private static final String WATERMARK_TEXT = "مجوهرات العز";
    private static final Color  GOLD           = new Color(212, 175, 55);
    private static final float  OPACITY        = 0.80f;

    @Value("${app.upload-dir:uploads}")
    private String uploadDir;

    // ── Public API ────────────────────────────────────────────────────────

    /**
     * Reads the uploaded file, stamps the watermark, saves the result, and
     * returns the public URL path (e.g. "/uploads/uuid_filename.jpg").
     */
    public String uploadWithWatermark(MultipartFile file) throws IOException {
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Only image files are accepted");
        }

        BufferedImage original = ImageIO.read(file.getInputStream());
        if (original == null) {
            throw new IllegalArgumentException("Cannot read image data — unsupported format");
        }

        String safeOriginalName = sanitizeFilename(file.getOriginalFilename());
        String format           = outputFormat(safeOriginalName);

        BufferedImage watermarked = applyWatermark(original);
        BufferedImage output      = flattenAlphaIfJpeg(watermarked, format);

        Path dir      = Paths.get(uploadDir).toAbsolutePath();
        Files.createDirectories(dir);
        String filename = UUID.randomUUID() + "_" + safeOriginalName;
        Path   dest     = dir.resolve(filename);
        ImageIO.write(output, format, dest.toFile());
        log.info("Saved watermarked image → {}", dest);

        return "/uploads/" + filename;
    }

    // ── Watermark ─────────────────────────────────────────────────────────

    private BufferedImage applyWatermark(BufferedImage src) {
        int w = src.getWidth();
        int h = src.getHeight();

        int type = src.getType() == BufferedImage.TYPE_CUSTOM
                   ? BufferedImage.TYPE_INT_RGB : src.getType();
        BufferedImage result = new BufferedImage(w, h, type);
        Graphics2D g = result.createGraphics();
        g.drawImage(src, 0, 0, null);

        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING,      RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);

        int  fontSize = Math.max(16, Math.min(w / 10, 64));
        Font font     = resolveArabicFont(fontSize);

        AttributedString attrStr = new AttributedString(WATERMARK_TEXT);
        attrStr.addAttribute(TextAttribute.FONT, font);
        attrStr.addAttribute(TextAttribute.RUN_DIRECTION, TextAttribute.RUN_DIRECTION_RTL);

        TextLayout  layout = new TextLayout(attrStr.getIterator(), g.getFontRenderContext());
        Rectangle2D bounds = layout.getBounds();

        int   pad = Math.max(8, w / 40);
        float tx  = Math.max(pad, (float) (w - bounds.getWidth()  - pad));
        float ty  = (float) (h - pad);

        // Shadow
        g.setComposite(AlphaComposite.getInstance(AlphaComposite.SRC_OVER, 0.55f));
        g.setColor(Color.BLACK);
        layout.draw(g, tx + 2, ty + 2);

        // Gold text
        g.setComposite(AlphaComposite.getInstance(AlphaComposite.SRC_OVER, OPACITY));
        g.setColor(GOLD);
        layout.draw(g, tx, ty);

        g.dispose();
        return result;
    }

    /** Try fonts most likely to support Arabic; fall back to Java logical font. */
    private Font resolveArabicFont(int size) {
        for (String name : new String[]{"Arial", "Tahoma", "Dialog"}) {
            Font f = new Font(name, Font.BOLD, size);
            if (f.canDisplayUpTo(WATERMARK_TEXT) == -1) return f;
        }
        return new Font(Font.SANS_SERIF, Font.BOLD, size);
    }

    // ── Helpers ───────────────────────────────────────────────────────────

    /** JPEG format cannot store alpha — flatten onto white if needed. */
    private BufferedImage flattenAlphaIfJpeg(BufferedImage img, String format) {
        if ("jpg".equals(format) && img.getColorModel().hasAlpha()) {
            BufferedImage rgb = new BufferedImage(
                    img.getWidth(), img.getHeight(), BufferedImage.TYPE_INT_RGB);
            Graphics2D g = rgb.createGraphics();
            g.setColor(Color.WHITE);
            g.fillRect(0, 0, img.getWidth(), img.getHeight());
            g.drawImage(img, 0, 0, null);
            g.dispose();
            return rgb;
        }
        return img;
    }

    private String outputFormat(String filename) {
        int dot = filename.lastIndexOf('.');
        String ext = dot >= 0 ? filename.substring(dot + 1).toLowerCase() : "jpg";
        return "png".equals(ext) ? "png" : "jpg";
    }

    private String sanitizeFilename(String name) {
        if (name == null || name.isBlank()) return "image.jpg";
        return name.replaceAll("[^a-zA-Z0-9._-]", "_");
    }
}
