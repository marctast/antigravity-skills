---
name: user-guide
description: >-
  Erstellt anhand von bestehendem Programmcode, Skripten oder Web-Benutzeroberflächen verständliche,
  praxisnahe Benutzerhandbücher und Bedienungsanleitungen für Endanwender (ohne technisches Kauderwelsch).
  Nimmt über den integrierten Browser-Assistenten gezielt Screenshots von lokalen oder online erreichbaren
  Webprojekten auf (inklusive Pause für manuellen Login) und exportiert das fertige Handbuch automatisch
  als Markdown (MD), Online-Handbuch (HTML) und druckfertiges PDF unter einem frei wählbaren Namen.
  Wird ausgelöst durch /user-guide, /manual oder Aufforderungen wie "schreibe ein Benutzerhandbuch",
  "erstelle eine Bedienungsanleitung für diesen Code" oder "wie bedient man das".
---

# Skill: User Guide Creator (`/user-guide`)

Dieser Skill nimmt die Perspektive eines echten Endanwenders ein. Er analysiert bestehende Programmdateien, Skripte und Web-Benutzeroberflächen, erstellt bei Bedarf echte Screenshots über den integrierten **Browser-Assistenten** und übersetzt alles in ein praxistaugliches, optisch ansprechendes Handbuch – vollkommen frei von Entwickler-Jargon.

## 1. Vorab-Klärung vor dem Start

Prüfe zu Beginn, welche Angaben der Nutzer bereits mitgegeben hat. Frage **nur** kurz und einfach nach den fehlenden Punkten (maximal 1 kurze Rückfrage-Runde, nichts unnötig doppelt fragen):

1. **Name / Thema des Handbuchs:**
   - Wie soll das Handbuch heißen (z. B. `rechnungs-tool`, `kundenportal` oder `zeiterfassung`)?
   - Daraus wird der Dateiname und der eigene Unterordner gebildet: `handbuecher/<name>/`.
2. **Screenshot-Detailgrad:**
   - **Kompakt:** Nur die wichtigsten Ansichten (z. B. Startseite, zentrale Eingabemaske, fertiges Ergebnis).
   - **Ausführlich:** Fast jeder relevante Handlungsschritt in Abschnitt 3 erhält ein eigenes Bild.
   - **Ohne:** Keine Screenshots (sinnvoll bei reinen Skripten oder Text-Werkzeugen ohne Web-Oberfläche).
3. **Zielformate:**
   - Standard ist der **3-in-1-Export**: **HTML** (Online-Handbuch) + **PDF** (Download) + **MD** (bearbeitbare Text-Vorlage).
   - Auf Wunsch können auch nur einzelne Formate erzeugt werden (z. B. nur HTML oder nur PDF).
4. **Quelle für Screenshots (nur falls Screenshots gewünscht sind):**
   - **Lokales Web-Projekt:** URL oder Startbefehl für die lokale Vorschau (z. B. `http://localhost:3000`).
   - **Online-Webseite:** Direktlink zur erreichbaren Seite.

---

## 2. Feste Kernregeln

1. **Die Nutzerbrille einnehmen:**
   - Analysiere das Projekt nicht als Programmierer, sondern als Anwender:
     - Welche Eingaben (Dateien, Eingabefelder, Parameter) muss der Nutzer bereitstellen?
     - Welche Aktionen (Klicks, Programmstarts) führt der Nutzer aus?
     - Welche Ergebnisse (Berichte, Tabellen, Exporte) entstehen am Ende?
   - Kein Wort über interne Code-Strukturen, Variablen, Schleifen oder Datenbank-Syntax.

2. **Verständliche Sprache (Kein Fachchinesisch):**
   - Formuliere klar, positiv und handlungsorientiert ("Du legst die Datei ab...", "Das System berechnet für dich...").
   - Technische Fehler und Zustände werden in verständliche Alltagslogik übersetzt.

3. **Verbindlicher 5-Stufen-Aufbau des Handbuchs:**
   Jede generierte Anleitung folgt dieser Struktur:

   - **🎯 1. Worum geht es? (Ziel & Nutzen):**
     - Was macht das Tool und welchen geschäftlichen Nutzen bringt es im Alltag?
   - **📋 2. Voraussetzungen & Vorbereitung:**
     - Welche Ausgangsdaten werden benötigt (z. B. Excel-Listen mit bestimmten Pflicht-Spalten, Zugangsdaten oder Vorlagen)?
   - **🚶 3. Schritt-für-Schritt-Bedienung:**
     - Klar nummerierte Anleitung vom Start bis zum Ziel. Jeder Schritt erklärt genau eine Handlung.
     - Screenshots sitzen **direkt unter dem passenden Schritt** mit sprechender Bildunterschrift.
   - **📊 4. Die Ergebnisse verstehen:**
     - Eine übersichtliche Tabelle aller erzeugten Ausgabespalten, Werte oder Statusangaben mit klarer Erklärung der Bedeutung.
   - **❓ 5. Typische Fragen & Problemlösung (FAQ):**
     - Die 3 bis 5 häufigsten Stolpersteine (z. B. *"Was tun, wenn eine Spalte fehlt?"*) und wie der Anwender sich sofort selbst helfen kann.

4. **Flexible Ordnerstruktur statt starrem Standardnamen:**
   Speichere jedes Handbuch sauber getrennt in einem eigenen Unterordner:

   ```text
   handbuecher/
   └── <name>/
       ├── <name>.md           # Bearbeitbare Text-Vorlage
       ├── <name>.html         # Fertiges Online-Handbuch (inkl. eingebetteter Bilder)
       ├── <name>.pdf          # Druckfertiges PDF zum Download
       └── screenshots/        # Nummerierte Original-Screenshots
           ├── 01-startseite.png
           ├── 02-eingabemaske.png
           └── 03-ergebnis.png
   ```

---

## 3. Browser-Assistent für Screenshots (lokal & online)

Wenn eine Web-Oberfläche existiert und Screenshots gewünscht sind (*Kompakt* oder *Ausführlich*):

1. **Screenshot-Plan erstellen:**
   - Lege vor dem Aufruf fest, welche konkreten Ansichten fotografiert werden sollen (passend zum gewählten Detailgrad).
   - Vergib schon im Plan klare, nummerierte Dateinamen (z. B. `01-startseite.png`, `02-filter-setzen.png`, `03-ergebnis-tabelle.png`).

2. **Lokale Projekte vorbereiten:**
   - Falls es sich um ein lokales Projekt handelt und noch kein lokaler Server läuft, starte ihn zuerst im Hintergrund und gib die `localhost:PORT`-Adresse an den Browser-Assistenten weiter.

3. **Browser-Assistent delegieren:**
   - Starte den eingebauten Browser-Assistenten über `invoke_subagent` mit `TypeName: "browser"`.
   - Übergib ihm die genaue Ziel-URL und die nummerierte Liste der gewünschten Ansichten / Arbeitsschritte.
   - **Wichtige Anweisung an den Browser-Assistenten:**
     - Sobald eine **Anmelde- bzw. Login-Seite** erscheint, soll er **sofort anhalten** und Bescheid geben.
     - Niemals Passwörter oder Zugangsdaten erfragen, speichern oder weitergeben.

4. **Login-Pause sauber abwickeln:**
   - Wenn der Browser-Assistent wegen eines Logins pausiert, bitte den Nutzer freundlich, sich **selbst direkt im Browser-Fenster anzumelden** und kurz Bescheid zu geben.
   - Sobald der Nutzer bestätigt, setze **denselben** Browser-Assistenten über `send_message` (mit seiner bestehenden `conversationId`) fort – so bleibt die aktive Anmeldung im Tab erhalten.

5. **Screenshots prüfen & einbinden:**
   - Kopiere die aufgenommenen und geprüften Screenshot-Dateien in den Ordner `handbuecher/<name>/screenshots/`.
   - Verwende klare, sprechende Dateinamen in der richtigen Reihenfolge (`01-...png`, `02-...png`, ...).
   - Binde jedes Bild im Markdown **direkt unter dem passenden Schritt** mit einer verständlichen Bildunterschrift ein:

     ```markdown
     ![Startseite des Kundenportals mit Übersicht der offenen Aufträge](screenshots/01-startseite.png)
     ```

---

## 4. Automatischer 3-in-1-Export (MD → HTML & PDF)

1. Speichere das fertige Markdown-Handbuch als `handbuecher/<name>/<name>.md`.
2. Führe danach das Export-Hilfsskript [scripts/export_manual.mjs](./scripts/export_manual.mjs) aus (erzeugt standardmäßig sowohl `<name>.html` als auch `<name>.pdf`):

   ```text
   node "<pfad-zu-diesem-skill>/scripts/export_manual.mjs" "<absoluter-pfad-zur-md-datei>"
   ```

   - Sprache wählen: `--lang de` (Standard) oder `--lang en` (für englische Beschriftungen wie *Contents* / *Updated*).
   - Nur HTML erzeugen: `--formats html` anhängen.
   - Nur PDF erzeugen: `--formats pdf` anhängen.
   - Bilder nicht direkt in die HTML-Datei einbetten (externe Dateipfade behalten): `--no-embed` anhängen.

3. **Prüfung nach dem Export:**
   - Stelle sicher, dass die erzeugten Dateien (`<name>.html` und/oder `<name>.pdf`) tatsächlich vorhanden und nicht leer sind.
   - Im Standardmodus sind alle Screenshots direkt in die HTML-Datei eingebettet, sodass sie auch beim Versenden oder Hochladen als einzelne Datei zuverlässig angezeigt werden.
   - Prüfe kurz, ob Bilder, Tabellen, Überschriften und Umlaute sauber dargestellt werden.

---

## 5. Ablauf des Erstellungsprozesses

```mermaid
flowchart TD
    A["Trigger: /user-guide"] --> B["1. Vorab-Klärung: Name, Screenshot-Detailgrad & Zielformat"]
    B --> C["2. Inhalt, Abläufe & Oberfläche analysieren"]
    C --> D{"Web-Oberfläche & Screenshots gewünscht?"}
    D -- "Ja (lokal oder online)" --> E["3. Browser-Assistent öffnet Seite (lokal ggf. zuerst starten)"]
    E --> F{"Login erforderlich?"}
    F -- "Ja" --> G["Pause: Nutzer meldet sich selbst im Browser an"]
    G --> H["4. Screenshots aufnehmen & nummeriert speichern"]
    F -- "Nein" --> H
    D -- "Nein" --> I["5. Handbuch-Text in Markdown verfassen (5-Stufen-Aufbau)"]
    H --> I
    I --> J["6. 3-in-1-Export: MD + HTML + PDF in handbuecher/<name>/"]
    J --> K["7. Dateien prüfen & einfache Testanleitung geben"]
```
