---
name: brand-assets
description: >-
  Analyzes a project's existing design (CSS, color palette, typography) and generates
  a complete, cohesive vector logo suite (SVGs, favicons, header banners, and textile prints
  for T-shirts and hoodies). Triggered by /brand-assets, /logos, or prompts like
  "create a logo suite", "build logos from CSS", or "create logos for web and apparel".
---

# Skill: Brand Assets Generator (`/brand-assets`)

This skill reads a project's visual DNA (color codes, border radii, and fonts from existing CSS files) and transforms it into a consistent, razor-sharp vector logo suite for every use case—from browser favicons to textile prints for team apparel.

---

## 1. Core Principles

1. **CSS as the Design Root:**
   - Before drawing, analyze the project's stylesheet:
     - Primary and accent colors (e.g., `#0ea5e9`, Brand Blue).
     - Dark and light backgrounds (e.g., `#020617` Obsidian, `#162033` Navy, `#ffffff`).
     - Geometric design language (corner radii, stroke weights, spacing).
     - Typography (font families such as `Inter`, `JetBrains Mono`, font weights).

2. **Channel Separation (Web vs. Textile Print):**
   - **Web & Screen:** May use subtle shading, fine borders, and transparencies.
   - **Textile Print (T-Shirts & Hoodies):** Strictly reduced shapes! Solid, bold contours without soft shadows, gradients, or transparent glass effects. High contrast against the fabric color (e.g., white & accent blue on black/navy fabric). Ideal for screen printing, flex foil, DTF, and embroidery.

3. **Pure Vectors (SVG):**
   - All master files are generated as clean vector graphics (`.svg`). They are infinitely scalable, lightweight, and razor-sharp on any medium.

---

## 2. The Standard Logo Suite

Every generated logo suite includes three packages by default:

### Package A: Web & App (`/web`)
* `logo-navbar.svg`: Compact wordmark and icon for navigation bars (approx. 36–48px height).
* `logo-dark.svg`: Full logo with high contrast for dark backgrounds.
* `logo-light.svg`: Full logo for light backgrounds.
* `favicon.svg`: Minimalist square icon (e.g., for browser tabs & bookmarks).
* `app-icon.svg`: Rounded square app icon (e.g., for web manifests & home screens).

### Package B: Header Graphic (`/header`)
* `header-banner-slim.svg`: Sleek, modern vector banner for the homepage (e.g., WordPress/Astra) that replaces oversized static blocks and adapts dynamically to mobile devices and 4K monitors.

### Package C: Textile Print & Merch (`/textile`)
* `textile-chest-badge.svg`: Compact logo for the left chest area (subtle, refined, embroidery-ready).
* `textile-back-print.svg`: Large-format back print (across the shoulder blades) with strong visibility from a distance—e.g., at the velodrome or in the paddock.
* `textile-mono-white.svg`: Pure white silhouette for universal 1-color printing on dark textiles.

---

## 3. Standard Location & Showcase Page

1. **Output Location:** Under `Logos/` in the project directory, organized into `web/`, `header/`, and `textile/`.
2. **Showcase Page (`overview.html`):** The skill always generates an interactive HTML overview inside `Logos/`. It lets the user inspect all logos directly in the browser, copy color codes, and interactively preview textile prints on black, white, and navy fabric.
