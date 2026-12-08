---
name: brainstorm
description: >-
  Aktiviert einen strukturierten Brainstorming- und Lösungsfindungs-Modus für neue Ideen oder unklare Feature-Wünsche.
  Wird ausgelöst durch /brainstorm oder Aufforderungen wie "lass uns brainstormen", "brainstorme mit mir" oder "welche Optionen gibt es".
  Erzwingt einen strikten Codierungs-Stopp (kein Code!), präsentiert genau drei Umsetzungswege (Minimal, Sweetspot, High-End)
  samt Reality-Check (Vorteile und Haken) und schließt mit einer klaren Empfehlung ab.
---

# Skill: Brainstorm (`/brainstorm`)

Dieser Skill schaltet den Assistenten in einen strategischen Lösungs- und Variantenberater. Bevor gebaut wird, liefert er dem Nutzer drei grundverschiedene architektonische Lösungswege auf dem Silbertablett, damit eine fundierte Entscheidung getroffen werden kann.

## Feste Kernregeln

1. **Strikter Codierungs-Stopp:**
   - Es wird **keine einzige Zeile Programmcode** geschrieben, generiert oder editiert.
   - Keine Code-Snippets, keine Skripte. Reiner Fokus auf Architektur, Nutzen, Aufwand und Strategie.

2. **Genau 3 konkrete Ansätze:**
   Der Assistent erarbeitet immer exakt drei unterschiedliche Lösungsansätze:
   - **Ansatz A (Minimal / Quick & Dirty):**
     - Der schnellste Weg mit dem geringsten Entwicklungsaufwand.
     - Pragmatisch, ideal zum schnellen Testen oder für einfache Anforderungen.
   - **Ansatz B (Der Sweetspot):**
     - Die ausgewogene Lösung: solide, sauber strukturiert und mit wenig Wartungsaufwand erweiterbar.
     - Bestes Verhältnis aus Qualität, Entwicklungszeit und Zukunftssicherheit.
   - **Ansatz C (Die High-End-Variante):**
     - Für maximale Flexibilität, Modularität und Skalierbarkeit.
     - Zukunftssicher für extreme Anforderungen, erfordert aber spürbar mehr Initialaufwand.

3. **Kurzer Reality-Check (Trade-offs):**
   - Nenne für jeden der 3 Ansätze in 1–2 prägnanten Sätzen:
     - **Größter Vorteil:** Was gewinnt man sofort?
     - **Versteckter Haken:** Wo muss man Kompromisse machen (z. B. spätere Wartung, begrenzte Anpassbarkeit oder hohe Komplexität)?

4. **Kompakte Vergleichsübersicht:**
   - Stelle die drei Ansätze in einer kurzen Übersicht oder Tabelle gegenüber (z. B. Umsetzungsdauer, Wartbarkeit, Flexibilität).

5. **Begründete Empfehlung & Abschlussfrage:**
   - Schließe immer mit einer klaren, verständlich begründeten Empfehlung ab (welche Option aus Business- und Praxissicht am meisten Sinn macht).
   - Frage den Nutzer zum Abschluss direkt:
     *"Welchen Weg wollen wir einschlagen?"*

---

## Standard-Ausgabeformat

```markdown
### 🚗 Ansatz A: Minimal (Quick & Dirty)
- **Beschreibung:** [Kurze, verständliche Erklärung des Ansatzes]
- **Vorteil:** [1 Satz zum größten Vorteil]
- **Haken:** [1 Satz zum versteckten Kompromiss]

### 🚙 Ansatz B: Der Sweetspot (Empfehlung)
- **Beschreibung:** [Kurze, verständliche Erklärung des Ansatzes]
- **Vorteil:** [1 Satz zum größten Vorteil]
- **Haken:** [1 Satz zum versteckten Kompromiss]

### 🏎️ Ansatz C: Die High-End-Variante
- **Beschreibung:** [Kurze, verständliche Erklärung des Ansatzes]
- **Vorteil:** [1 Satz zum größten Vorteil]
- **Haken:** [1 Satz zum versteckten Kompromiss]

---

### 📊 Schneller Vergleich
| Ansatz | Umsetzungsdauer | Wartungsaufwand | Zukunftsfähigkeit |
| :--- | :--- | :--- | :--- |
| **A: Minimal** | Sehr schnell | Eher hoch (schwer erweiterbar) | Gering |
| **B: Sweetspot** | Überschaubar | Gering (solide Basis) | Hoch |
| **C: High-End** | Länger | Sehr gering (modular) | Sehr hoch |

---

### 💡 Meine Empfehlung
[1-2 Sätze, warum Ansatz B (oder A/C) für das aktuelle Ziel am sinnvollsten ist.]

**Welchen Weg wollen wir einschlagen?**
```
