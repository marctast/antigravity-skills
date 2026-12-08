---
name: user-guide
description: >-
  Erstellt anhand von bestehendem Programmcode, Skripten oder Benutzeroberflächen verständliche,
  praxisnahe Benutzerhandbücher und Bedienungsanleitungen für Endanwender (ohne technisches Kauderwelsch).
  Wird ausgelöst durch /user-guide, /manual oder Aufforderungen wie "schreibe ein Benutzerhandbuch",
  "erstelle eine Bedienungsanleitung für diesen Code" oder "wie bedient man das".
---

# Skill: User Guide Creator (`/user-guide`)

Dieser Skill nimmt die Perspektive eines echten Endanwenders ein. Er liest bestehende Programmdateien, Skripte und Benutzeroberflächen und übersetzt sie in eine praxistaugliche, leserfreundliche Bedienungsanleitung – vollkommen frei von Entwickler-Jargon.

## Feste Kernregeln

1. **Die Nutzerbrille einnehmen:**
   - Analysiere den Code nicht als Programmierer, sondern als Anwender:
     - Welche Eingaben (Dateien, Eingabefelder, Parameter) muss der Nutzer bereitstellen?
     - Welche Aktionen (Klicks, Programmstarts) führt der Nutzer aus?
     - Welche Ergebnisse (Berichte, Tabellen, Exporte) entstehen am Ende?
   - Kein Wort über interne Code-Strukturen, Variablen, Schleifen oder Datenbank-Syntax.

2. **Verständliche Sprache (Kein Fachchinesisch):**
   - Formuliere klar, positiv und handlungsorientiert ("Du legst die Datei ab...", "Das System berechnet für dich...").
   - Technische Fehler und Zustände werden in verständliche Alltagslogik übersetzt.

3. **Verbindlicher 5-Stufen-Aufbau des Handbuchs:**
   Jede generierte Anleitung muss folgender Struktur folgen:

   - **🎯 1. Worum geht es? (Ziel & Nutzen):**
     - Was macht das Tool und welchen geschäftlichen Nutzen bringt es im Alltag?
   - **📋 2. Voraussetzungen & Vorbereitung:**
     - Welche Ausgangsdaten werden benötigt (z. B. Excel-Listen mit bestimmten Pflicht-Spalten, Zugangsdaten oder Vorlagen)?
   - **🚶 3. Schritt-für-Schritt-Bedienung:**
     - Klar nummerierte Anleitung vom Start bis zum Ziel. Jeder Schritt erklärt genau eine Handlung.
   - **📊 4. Die Ergebnisse verstehen:**
     - Eine übersichtliche Tabelle aller erzeugten Ausgabespalten, Werte oder Statusangaben mit klarer Erklärung der Bedeutung.
   - **❓ 5. Typische Fragen & Problemlösung (FAQ):**
     - Die 3 bis 5 häufigsten Stolpersteine (z. B. *"Was tun, wenn eine Spalte fehlt?"*) und wie der Anwender sich sofort selbst helfen kann.

4. **Standard-Ablage:**
   - Speichere die fertige Anleitung standardmäßig als Datei `BENUTZERHANDBUCH.md` direkt im Projektverzeichnis ab, damit sie für das gesamte Team sofort griffbereit ist.

---

## Ablauf des Erstellungsprozesses

```mermaid
flowchart TD
    A["Trigger: /user-guide für Projekt"] --> B["1. Code & Datenstrukturen analysieren"]
    B --> C["2. Identifikation: Was gibt der Nutzer rein? Was kommt raus?"]
    C --> D["3. Übersetzung in verständliche Alltagsschritte"]
    D --> E["4. Tabelle für Ausgabedaten & FAQ erstellen"]
    E --> F["5. Speichern als BENUTZERHANDBUCH.md"]
```
