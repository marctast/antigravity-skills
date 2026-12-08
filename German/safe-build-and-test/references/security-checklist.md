# Sicherheits-Prüfliste (Security Checklist)

Diese Prüfliste dient als Leitfaden für die Sicherheitsprüfung vor dem Abschluss von Programmieraufgaben:

## 1. Dateneinschleusung & Injektionsschutz
- [ ] Werden SQL-Abfragen ausschließlich über parametrisierte Statements / ORM ausgeführt?
- [ ] Werden Shell-Befehle oder Systemaufrufe ohne ungeprüfte Parameterübergabe ausgeführt?

## 2. Eingabekontrolle & Validierung
- [ ] Werden alle Benutzereingaben auf Typ (z. B. Zahl, String), erwartete Länge und zulässige Wertebereiche validiert?
- [ ] Werden Sonderzeichen oder potenziell bösartiger HTML-/Script-Code neutralisiert (Escaping/Sanitizing)?

## 3. Vertrauliche Daten & Secrets
- [ ] Sind keine Passwörter, API-Keys, Private Keys oder Zugangsdaten im Quellcode hinterlegt?
- [ ] Werden Umgebungsvariablen (`.env`) oder ein sicherer Key-Store verwendet?
- [ ] Sind `.env`-Dateien in `.gitignore` eingetragen?

## 4. Dateisystem & Pfade
- [ ] Sind Dateipfade gegen Directory Traversal (`../`) geschützt?
- [ ] Werden hochgeladene oder verarbeitete Dateien auf zulässige Dateiendungen und Formate beschränkt?

## 5. Fehlerbehandlung & Informationssicherheit
- [ ] Werden keine internen Fehlermeldungen, Datenbankstrukturen oder Stack-Traces an den Endanwender ausgegeben?
- [ ] Werden Fehler sauber protokolliert, ohne sensible Daten im Logfile zu hinterlassen?
