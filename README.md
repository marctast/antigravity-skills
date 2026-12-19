# Antigravity Custom Skills

[English](#english) | [Deutsch](#deutsch)

---

<a name="english"></a>
## 🇬🇧 English

A curated collection of custom workflow and productivity skills for **Antigravity**.  
All skills are provided in both **English** (`English/`) and **German** (`German/`).

### Folder Structure

```text
antigravity-skills/
├── English/                  # English translations of all custom skills
├── German/                   # Original German custom skills
├── LICENSE
└── README.md
```

### Included Skills

| Skill | Triggers | Purpose |
| :--- | :--- | :--- |
| **[brainstorm](English/brainstorm/SKILL.md)** | `/brainstorm`, *"let's brainstorm"*, *"what are my options"* | Enforces a strict no-code brainstorming mode, presents 3 approaches (Minimal, Sweet Spot, High-End) with trade-offs, and gives a clear recommendation. |
| **[brand-assets](English/brand-assets/SKILL.md)** | `/brand-assets`, `/logos`, *"create a logo suite"* | Reads a project's CSS design tokens and generates a cohesive SVG logo suite for web, headers, and textile printing plus an interactive HTML preview. |
| **[debug-isolate](English/debug-isolate/SKILL.md)** | `/debug-isolate`, `/debug`, *"fix this bug"* | Enforces a lab-style debugging workflow: freeze production code, build an isolated reproduction script, explain the root cause, apply a minimal fix, and verify. |
| **[safe-build-and-test](English/safe-build-and-test/SKILL.md)** | Automatic on coding tasks | Requires an isolated test harness with mock data, autonomous terminal test runs until green, and a structured [security checklist](English/safe-build-and-test/references/security-checklist.md). |
| **[sparring](English/sparring/SKILL.md)** | `/sparring`, *"grill me"*, *"review my concept"* | Acts as a critical sparring partner with a strict coding stop, asks 2–3 focused questions per turn, and delivers a sign-off specification. |
| **[user-guide](English/user-guide/SKILL.md)** | `/user-guide`, `/manual`, *"write a user guide"* | Turns existing code or web UIs into a jargon-free, 5-part end-user manual with optional browser screenshots (local or online, with manual login pause), configurable detail level, custom naming, and automatic 3-in-1 export (`MD`, standalone `HTML`, print-ready `PDF` via Node.js + Chrome/Edge). |

### Quick Installation

Copy the skill folders from `English/` (or `German/`) into your Antigravity skills directory:

- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/marctast/antigravity-skills.git
  Copy-Item -Path ".\antigravity-skills\English\*" -Destination "$env:USERPROFILE\.gemini\config\skills\" -Recurse -Force
  ```
- **macOS / Linux:**
  ```bash
  git clone https://github.com/marctast/antigravity-skills.git
  cp -r ./antigravity-skills/English/* ~/.gemini/config/skills/
  ```

---

<a name="deutsch"></a>
## 🇩🇪 Deutsch

Eine Sammlung selbst geschriebener Workflow- und Produktivitäts-Skills für **Antigravity**.  
Alle Skills liegen sowohl auf **Deutsch** (`German/`) als auch auf **Englisch** (`English/`) vor.

### Ordnerstruktur

```text
antigravity-skills/
├── German/                   # Originale deutsche Custom Skills
├── English/                  # Englische Übersetzungen aller Custom Skills
├── LICENSE
└── README.md
```

### Enthaltene Skills

| Skill | Auslöser (Trigger) | Zweck |
| :--- | :--- | :--- |
| **[brainstorm](German/brainstorm/SKILL.md)** | `/brainstorm`, *"lass uns brainstormen"*, *"welche Optionen gibt es"* | Erzwingt einen strikten Codierungs-Stopp, stellt 3 Lösungswege (Minimal, Sweetspot, High-End) mit Vor- und Nachteilen vor und gibt eine klare Empfehlung. |
| **[brand-assets](German/brand-assets/SKILL.md)** | `/brand-assets`, `/logos`, *"erstelle einen Logosatz"* | Analysiert bestehendes CSS und erzeugt einen vollständigen SVG-Logosatz für Web, Header und Textildruck inklusive interaktiver HTML-Schauseite. |
| **[debug-isolate](German/debug-isolate/SKILL.md)** | `/debug-isolate`, `/debug`, *"behebe diesen Fehler"* | Erzwingt ein sicheres Labor-Debugging: erst Produktivcode sperren, Fehler isoliert nachstellen, Ursache verständlich erklären, minimal beheben und gegenprüfen. |
| **[safe-build-and-test](German/safe-build-and-test/SKILL.md)** | Automatisch bei Programmieraufgaben | Verlangt ein isoliertes Test-Harness mit Beispieldaten, selbstständige Tests im Terminal bis alles grün ist und eine [Sicherheits-Prüfliste](German/safe-build-and-test/references/security-checklist.md). |
| **[sparring](German/sparring/SKILL.md)** | `/sparring`, *"quetsch mich aus"*, *"prüfe mein Konzept"* | Prüft Ideen als kritischer Sparringspartner ohne Code zu schreiben, stellt häppchenweise 2–3 Fragen und erstellt am Ende eine Spezifikation. |
| **[user-guide](German/user-guide/SKILL.md)** | `/user-guide`, `/manual`, *"schreibe ein Benutzerhandbuch"* | Übersetzt bestehenden Code oder Web-Oberflächen in eine verständliche 5-Stufen-Anleitung ohne Fachchinesisch – mit optionalen Browser-Screenshots (lokal oder online, inkl. Login-Pause), wählbarem Detailgrad, freiem Dateinamen und automatischem 3-in-1-Export (`MD`, eigenständiges `HTML`, druckfertiges `PDF` über Node.js + Chrome/Edge). |

### Schnelle Installation

Kopiere die gewünschten Skill-Ordner aus `German/` (oder `English/`) in deinen Antigravity-Skills-Ordner:

- **Windows (PowerShell):**
  ```powershell
  git clone https://github.com/marctast/antigravity-skills.git
  Copy-Item -Path ".\antigravity-skills\German\*" -Destination "$env:USERPROFILE\.gemini\config\skills\" -Recurse -Force
  ```
- **macOS / Linux:**
  ```bash
  git clone https://github.com/marctast/antigravity-skills.git
  cp -r ./antigravity-skills/German/* ~/.gemini/config/skills/
  ```
