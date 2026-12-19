---
name: user-guide
description: >-
  Creates clear, practical user manuals and operating instructions for end users based on existing
  program code, scripts, or web user interfaces (without technical jargon).
  Captures targeted screenshots of local or online web projects via the built-in browser assistant
  (including a pause for manual sign-in) and automatically exports the finished manual as Markdown (MD),
  standalone online HTML, and print-ready PDF under a custom name.
  Triggered by /user-guide, /manual, or prompts like "write a user guide",
  "create a manual for this code", or "how do you use this".
---

# Skill: User Guide Creator (`/user-guide`)

This skill adopts the perspective of a real end user. It analyzes existing program files, scripts, and web user interfaces, captures real screenshots via the built-in **Browser Assistant** when needed, and turns everything into a practical, visually polished manual—completely free of developer jargon.

## 1. Quick Clarification Before Starting

Check which details the user has already provided. Only ask briefly and simply for missing items (at most 1 short follow-up turn):

1. **Manual Name / Topic:**
   - What should the manual be named (e.g., `invoice-tool`, `customer-portal`, or `time-tracking`)?
   - This becomes the filename and its own subfolder: `manuals/<name>/`.
2. **Screenshot Detail Level:**
   - **Compact:** Only the key views (e.g., start page, main input form, final result).
   - **Detailed:** Nearly every relevant action step in Section 3 gets its own screenshot.
   - **None:** No screenshots (ideal for pure scripts or CLI tools without a web UI).
3. **Output Formats:**
   - Default is the **3-in-1 export**: **HTML** (online manual) + **PDF** (download) + **MD** (editable source).
   - Optionally generate only specific formats (e.g., HTML only or PDF only).
4. **Screenshot Source (only if screenshots are requested):**
   - **Local web project:** URL or start command for the local preview (e.g., `http://localhost:3000`).
   - **Online website:** Direct URL to the live page.

---

## 2. Core Rules

1. **Put on the User's Glasses:**
   - Analyze the project not as a programmer, but as a user:
     - Which inputs (files, input fields, parameters) must the user provide?
     - Which actions (clicks, program starts) does the user perform?
     - Which results (reports, tables, exports) are produced at the end?
   - Not a single word about internal code structures, variables, loops, or database syntax.

2. **Plain Language (No Tech Jargon):**
   - Write clearly, positively, and action-oriented ("You place the file in...", "The system calculates for you...").
   - Technical errors and states are translated into understandable everyday logic.

3. **Mandatory 5-Part Guide Structure:**
   Every generated manual follows this structure:

   - **🎯 1. What Is This For? (Goal & Benefit):**
     - What does the tool do and what business value does it bring to everyday work?
   - **📋 2. Prerequisites & Preparation:**
     - What source data is needed (e.g., Excel sheets with specific required columns, credentials, or templates)?
   - **🚶 3. Step-by-Step Instructions:**
     - Clearly numbered guide from start to finish. Each step explains exactly one action.
     - Screenshots sit **directly below the matching step** with a clear caption.
   - **📊 4. Understanding the Results:**
     - A clear table of all generated output columns, values, or statuses with a plain explanation of what they mean.
   - **❓ 5. Common Questions & Troubleshooting (FAQ):**
     - The 3 to 5 most frequent stumbling blocks (e.g., *"What should I do if a column is missing?"*) and how the user can immediately help themselves.

4. **Flexible Folder Structure (No Hardcoded Name):**
   Save each manual cleanly in its own subfolder:

   ```text
   manuals/
   └── <name>/
       ├── <name>.md           # Editable source text
       ├── <name>.html         # Standalone online manual (images embedded)
       ├── <name>.pdf          # Print-ready PDF for download
       └── screenshots/        # Numbered original screenshots
           ├── 01-start-page.png
           ├── 02-input-form.png
           └── 03-results.png
   ```

---

## 3. Browser Assistant for Screenshots (Local & Online)

When a web interface exists and screenshots are requested (*Compact* or *Detailed*):

1. **Plan the Screenshots:**
   - Decide upfront which specific views to capture (matching the chosen detail level).
   - Assign clear, numbered filenames (e.g., `01-start-page.png`, `02-apply-filters.png`, `03-results-table.png`).

2. **Prepare Local Projects:**
   - If the project runs locally and no dev server is running yet, start it in the background first and pass the `localhost:PORT` URL to the browser assistant.

3. **Delegate to the Browser Assistant:**
   - Launch the built-in browser assistant via `invoke_subagent` with `TypeName: "browser"`.
   - Give it the exact target URL and the numbered list of views/steps to capture.
   - **Important instruction for the browser assistant:**
     - Pause immediately whenever a **sign-in / login page** appears and notify the parent agent.
     - Never ask for, store, or pass passwords or credentials.

4. **Handle the Login Pause Cleanly:**
   - When the browser assistant pauses at a login screen, politely ask the user to **sign in directly in the browser pane** and let you know when they are done.
   - Once the user confirms, resume the **same** browser assistant via `send_message` (using its existing `conversationId`) so the authenticated tab session is preserved.

5. **Verify & Embed Screenshots:**
   - Copy the captured and verified screenshots into `manuals/<name>/screenshots/`.
   - Use clear, descriptive filenames in sequence (`01-...png`, `02-...png`, ...).
   - Embed each screenshot in Markdown **directly under the matching step** with a descriptive caption:

     ```markdown
     ![Customer portal home screen showing open orders](screenshots/01-start-page.png)
     ```

---

## 4. Automatic 3-in-1 Export (MD → HTML & PDF)

1. Save the finished Markdown manual as `manuals/<name>/<name>.md`.
2. Run the helper script [scripts/export_manual.mjs](./scripts/export_manual.mjs) (by default produces both `<name>.html` and `<name>.pdf`):

   ```text
   node "<path-to-this-skill>/scripts/export_manual.mjs" "<absolute-path-to-md-file>" --lang en
   ```

   - Choose language: `--lang en` (for English labels like *Contents* / *Updated*) or `--lang de` (default).
   - HTML only: append `--formats html`.
   - PDF only: append `--formats pdf`.
   - Keep external image links instead of embedding base64 data: append `--no-embed`.

3. **Verify After Export:**
   - Confirm that the generated files (`<name>.html` and/or `<name>.pdf`) exist and are non-empty.
   - By default, all screenshots are embedded directly into the HTML file so it works reliably as a single standalone online manual.
   - Quickly verify that images, tables, headings, and special characters render cleanly.

---

## 5. Creation Workflow

```mermaid
flowchart TD
    A["Trigger: /user-guide"] --> B["1. Quick check: name, screenshot detail & output format"]
    B --> C["2. Analyze content, workflows & UI"]
    C --> D{"Web UI & screenshots requested?"}
    D -- "Yes (local or online)" --> E["3. Browser assistant opens page (start local server if needed)"]
    E --> F{"Login required?"}
    F -- "Yes" --> G["Pause: user signs in manually in the browser"]
    G --> H["4. Capture & save numbered screenshots"]
    F -- "No" --> H
    D -- "No" --> I["5. Write manual in Markdown (5-part structure)"]
    H --> I
    I --> J["6. 3-in-1 export: MD + HTML + PDF in manuals/<name>/"]
    J --> K["7. Verify outputs & provide simple test steps"]
```
