---
name: brand-assets
description: >-
  Analysiert das bestehende Design (CSS, Farbpalette, Typografie) eines Projekts und generiert
  einen vollständigen, harmonischen Vektor-Logosatz (SVG, Favicons, Header-Banner und Textildruck
  für T-Shirts und Kapuzenpullover). Wird ausgelöst durch /brand-assets, /logos oder Aufforderungen
  wie "erstelle einen Logosatz", "baue Logos aus dem CSS" oder "erstelle Logos für Web und Kleidung".
---

# Skill: Brand Assets Generator (`/brand-assets`)

Dieser Skill liest die gestalterische DNA eines Projekts (Farbcodes, Radien, Schriftarten aus vorhandenen CSS-Dateien) aus und verwandelt sie in einen konsistenten, gestochen scharfen Vektor-Logosatz für alle Anwendungsbereiche – vom Browser-Favicon bis zum Textildruck für Team-Kleidung.

---

## 1. Kern-Prinzipien

1. **CSS als Design-Wurzel:**
   - Analysiere vor dem Zeichnen das Stylesheet des Projekts:
     - Primär- und Akzentfarben (z. B. `#0ea5e9`, Brand Blue).
     - Dunkel- und Hell-Hintergründe (z. B. `#020617` Obsidian, `#162033` Navy, `#ffffff`).
     - Geometrische Formensprache (Eckradien, Liniendicken, Abstände).
     - Typografie (Schriftarten wie `Inter`, `JetBrains Mono`, Schriftschnitte).

2. **Kanal-Trennung (Web vs. Textildruck):**
   - **Web & Bildschirm:** Darf moderne Schattierungen, feine Rahmen und Transparenzen nutzen.
   - **Textildruck (T-Shirts & Hoodies):** Streng reduzierte Formen! Feste, kräftige Konturen ohne weiche Schatten, Verläufe oder transparente Glaseffekte. Hoher Kontrast gegen die Textilfarbe (z. B. Weiß & Akzentblau auf schwarzem/navyfarbenem Stoff). Perfekt geeignet für Siebdruck, Flexfolie, DTF und Stickerei.

3. **Reine Vektoren (SVG):**
   - Alle Master-Dateien werden als saubere Vektorgrafiken (`.svg`) erzeugt. Sie sind unendlich skalierbar, extrem leichtgewichtig und gestochen scharf auf jedem Medium.

---

## 2. Der Standard-Logosatz

Jeder generierte Logosatz umfasst standardmäßig drei Pakete:

### Paket A: Web & App (`/web`)
* `logo-navbar.svg`: Kompakte Wort- und Bildmarke für Navigationsleisten (Höhe ca. 36–48px).
* `logo-dark.svg`: Voll-Logo mit hohem Kontrast für dunkle Hintergründe.
* `logo-light.svg`: Voll-Logo für helle Hintergründe.
* `favicon.svg`: Minimalistisches Quadrat-Icon (z. B. für Browser-Tabs & Bookmarks).
* `app-icon.svg`: App-Icon im quadratischen Abrundungsformat (z. B. für Web-Manifest & Homescreens).

### Paket B: Header-Grafik (`/header`)
* `header-banner-slim.svg`: Schlankes, modernes Vektorbanner für die Startseite (z. B. WordPress/Astra), das den bisherigen statischen Riesenblock ablöst und sich dynamisch an Mobilgeräte und 4K-Monitore anpasst.

### Paket C: Textildruck & Merch (`/textil`)
* `textil-brust-badge.svg`: Kompaktes Logo für die linke Brustseite (dezent, edel, stickbar).
* `textil-ruecken-print.svg`: Großformatiger Rückenprint (quer über die Schulterblätter) mit starker Fernwirkung auf der Radrennbahn oder im Fahrerlager.
* `textil-einfarbig-weiss.svg`: Rein weiße Silhouette für universellen 1-Farb-Druck auf dunklen Textilien.

---

## 3. Standard-Ablage & Schauseite

1. **Ablageort:** Unter `Logos/` im Projektverzeichnis, aufgeteilt in `web/`, `header/` und `textil/`.
2. **Schauseite (`uebersicht.html`):** Der Skill erzeugt immer eine interaktive HTML-Übersicht im Ordner `Logos/`. Sie erlaubt es dem Anwender, alle Logos direkt im Browser zu begutachten, Farbcodes zu kopieren und die Textildrucke interaktiv auf schwarzem, weißem und navyfarbenem Stoff zu simulieren.
