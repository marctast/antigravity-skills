---
name: safe-build-and-test
description: >-
  Verwende diesen Skill bei jeder Programmieraufgabe, bei der neuer Code geschrieben, geändert oder refaktoriert wird.
  Er erzwingt den Aufbau eines isolierten Test-Harness mit Beispieldaten (Mock-Daten), die selbstständige Ausführung
  und Fehlerbehebung im Terminal bis zum erfolgreichen Durchlauf sowie einen umfassenden Sicherheits-Check vor der Fertigmeldung.
---

# Safe Build & Test Skill

Dieser Skill stellt sicher, dass jeder geschriebene oder modifizierte Code vor der Auslieferung gründlich auf Funktion und Sicherheit geprüft wird. Er arbeitet wie eine geschützte Teststrecke mit integriertem Sicherheits-TÜV.

## Feste Kernregeln

1. **Kein Code ohne Test-Harness:** Jeder neue oder veränderte Code muss durch ein isoliertes Testskript mit realistischen Beispieldaten (Mock-Daten) verifiziert werden.
2. **Autonome Fehlerbehebung im Terminal:** Tests müssen im Terminal ausgeführt werden. Treten Fehler auf, analysiert und behebt der Assistent diese selbstständig, bis alle Tests fehlerfrei ("grün") durchlaufen.
3. **Obligatorischer Sicherheits-Check:** Vor Abschluss muss der Code systematisch auf häufige Sicherheitslücken geprüft werden.
4. **Transparenter Abschluss:** Der Nutzer wird erst informiert, wenn sowohl die Funktionstests als auch der Sicherheits-Check bestanden sind. Die Rückmeldung enthält eine verständliche Zusammenfassung der Tests und Prüfergebnisse.

---

## Ablauf in 4 Phasen

### Phase 1: Test-Harness & Beispieldaten (Mock-Daten)
- Baue für die neue oder geänderte Komponente ein dediziertes Test-Harness (z. B. `test_harness.py`, `test_harness.js` oder sprachspezifische Unit-Tests).
- Verwende **Mock-Daten** (simulierte Datenbankeinträge, API-Antworten oder Nutzertests), damit die Tests völlig unabhängig von externen Diensten und ohne Seiteneffekte laufen.
- Decke mindestens folgende Fälle ab:
  - **Standardfall (Happy Path):** Korrekte Eingaben führen zum erwarteten Ergebnis.
  - **Grenzfälle (Edge Cases):** Leere Eingaben, Maximalwerte, Nullwerte oder unerwartete Datentypen.
  - **Fehlerbehandlung:** Ungültige Eingaben werden sauber und kontrolliert abgefangen.

### Phase 2: Selbstständige Ausführung & Fehlerbehebung
- Führe das Test-Harness direkt im Terminal aus (z. B. via `python <testfile>`, `node <testfile>`, `npm test` etc.).
- **Fehlerschleife:**
  1. Fällt ein Test durch, analysiere die Ursache präzise.
  2. Passe den Code oder das Harness zielgerichtet an.
  3. Führe den Test erneut aus.
  4. Wiederhole diesen Schritt, bis alle Tests zu 100 % bestanden sind.

### Phase 3: Sicherheits-Check (Security Audit)
Überprüfe den Code anhand der folgenden Prüfpunkte:
- **SQL- / Befehls-Injektionen:** Werden parametrisierte Queries bzw. Prepared Statements verwendet? Gibt es dynamisch zusammengebaute Befehlsstrings?
- **Eingabevalidierung & Sanitizing:** Werden alle von außen kommenden Parameter (Formulareingaben, URL-Parameter, Datei-Uploads) auf Typ, Format und erlaubte Zeichen geprüft?
- **Secrets & Zugangsdaten:** Befinden sich Passwörter, API-Schlüssel oder Tokens im Code? (Dürfen niemals hartcodiert sein, müssen über Umgebungsvariablen wie `.env` geladen werden).
- **Dateipfade & Directory Traversal:** Werden Dateinamen und Pfadangaben bereinigt, sodass Angreifer nicht auf geschützte Systemordner zugreifen können?
- **Abhängigkeiten & Bibliotheken:** Werden nur vertrauenswürdige und benötigte Pakete verwendet?
- **Informationslecks:** Werden im Fehlerfall interne Systemdetails oder Stack-Traces verborgen, damit Angreifer keine Systemdetails ausspähen können?

### Phase 4: Abschlussbericht für den Nutzer
Sobald Tests und Sicherheits-Check erfolgreich abgeschlossen sind, gib eine klare, stakeholdergerechte Rückmeldung:
1. **Was wurde getestet:** Kurze Aufzählung der geprüften Funktionen und Test-Szenarien (inkl. Grenzfälle).
2. **Was wurde sicherheitsseitig geprüft:** Kurze Bestätigung der geprüften Schutzmechanismen (z. B. SQL-Schutz, Secrets-Prüfung, Eingabevalidierung).
3. **Testergebnis:** Bestätigung des fehlerfreien Testlaufs.
