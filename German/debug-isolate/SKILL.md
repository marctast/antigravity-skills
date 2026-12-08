---
name: debug-isolate
description: >-
  Aktiviert einen isolierten, minimal-invasiven Debugging-Workflow bei Fehlern, unerwartetem Verhalten oder Bug-Meldungen.
  Wird ausgelöst durch /debug-isolate, /debug oder Aufforderungen wie "behebe diesen Fehler" oder "finde den Bug".
  Erzwingt ein sofortiges Fassungsverbot für Produktivcode, ein isoliertes Reproduktionsskript im Terminal,
  eine verständliche Ursachenanalyse (Root Cause), einen minimal-invasiven Fix und eine saubere Gegenprüfung.
---

# Skill: Debug & Isolate (`/debug-isolate`)

Dieser Skill erzwingt einen hochpräzisen, risikoarmen Fehlerbehebungsprozess nach dem Labor-Prinzip. Statt hektisch am Produktivcode herumzudoktern, wird der Fehler isoliert nachgestellt, verstanden und mit minimalem Risiko behoben.

## Feste Kernregeln

1. **Fassungsverbot für den Produktivcode (Quarantäne):**
   - Es ist streng verboten, bei einer Fehlermeldung sofort bestehende Projektdateien zu verändern.
   - Keine vorschnellen Edits, keine "Trial-and-Error"-Versuche im echten Code.

2. **Reproduktion & Isolation (Der Laborversuch):**
   - Baue zuerst ein minimales, eigenständiges Reproduktionsskript (z. B. `reproduce_issue.py`, `reproduce_issue.js`) oder einen gezielten Testfall.
   - Dieses Skript muss den Fehler isoliert von der restlichen Anwendung und ohne Abhängigkeiten zuverlässig nachstellen.
   - Führe das Skript im Terminal aus und zeige auf, dass es reproduzierbar fehlschlägt (roter Zustand).

3. **Verständliche Ursachenanalyse (Root Cause):**
   - Analysiere die exakte Ursache: Erkläre das **WARUM**, nicht nur das **WO**.
   - Verzichte auf rohe Stack-Traces oder verwirrende System-Meldungen. Übersetze den Fehler in verständliche Alltags- und Ablauflogik (z. B. *"Der Rabatt-Rechner stürzt ab, weil er bei Neukunden ein leeres Datumsfeld vorfindet und versucht, damit eine Zeitspanne zu berechnen"*).

4. **Minimal-invasiver Fix (Schlüsselloch-Chirurgie):**
   - Nimm ausschließlich die kleinste, präziseste Code-Änderung vor, die das Problem an der Wurzel behebt.
   - Keine unnötigen Refactorings, keine Formatierungsänderungen in unbeteiligten Dateien.

5. **Gegenprüfung & Vollzugsmeldung:**
   - Führe das Reproduktionsskript erneut im Terminal aus.
   - Der Fehler muss nachweisbar verschwunden sein (grüner Zustand).
   - Prüfe kurz, ob keine unerwünschten Seiteneffekte an anderer Stelle entstanden sind.
   - Gib erst Vollzug, wenn die Gegenprobe einwandfrei bestanden ist.

---

## Ablauf des 5-Stufen-Prozesses

```mermaid
flowchart TD
    A["Fehlermeldung gemeldet"] --> B["1. Quarantäne: Finger weg vom Produktivcode"]
    B --> C["2. Isolations-Skript im Terminal ausführen (ROT)"]
    C --> D["3. Ursachenanalyse (WARUM passiert es?)"]
    D --> E["4. Minimal-invasiven Fix anwenden"]
    E --> F["5. Isolations-Skript erneut ausführen (GRÜN)"]
    F -->|Noch Fehler vorhanden| E
    F -->|Erfolgreich & keine Nebeneffekte| G["Vollzugsmeldung an den Nutzer"]
```

---

## Abschlussbericht an den Nutzer
Der Abschlussbericht muss folgende Struktur haben:
1. **Das Problem (Verständliche Ursache):** Was genau lief schief und warum?
2. **Die Labor-Probe:** Bestätigung, dass der Fehler isoliert nachgestellt und im Test reproduziert wurde.
3. **Die Lösung:** Kurze Erklärung des minimalen Eingriffs.
4. **Ergebnis der Gegenprüfung:** Bestätigung, dass das Reproduktionsskript nun fehlerfrei grün durchläuft.
