---
name: user-guide
description: >-
  Creates clear, practical user manuals and operating instructions for end users based on existing
  program code, scripts, or user interfaces (without technical jargon).
  Triggered by /user-guide, /manual, or prompts like "write a user guide",
  "create a manual for this code", or "how do you use this".
---

# Skill: User Guide Creator (`/user-guide`)

This skill adopts the perspective of a real end user. It reads existing program files, scripts, and user interfaces and translates them into a practical, reader-friendly operating manual—completely free of developer jargon.

## Core Rules

1. **Put on the User's Glasses:**
   - Analyze the code not as a programmer, but as a user:
     - Which inputs (files, input fields, parameters) must the user provide?
     - Which actions (clicks, program starts) does the user perform?
     - Which results (reports, tables, exports) are produced at the end?
   - Not a single word about internal code structures, variables, loops, or database syntax.

2. **Plain Language (No Tech Jargon):**
   - Write clearly, positively, and action-oriented ("You place the file in...", "The system calculates for you...").
   - Technical errors and states are translated into understandable everyday logic.

3. **Mandatory 5-Part Guide Structure:**
   Every generated manual must follow this structure:

   - **🎯 1. What Is This For? (Goal & Benefit):**
     - What does the tool do and what business value does it bring to everyday work?
   - **📋 2. Prerequisites & Preparation:**
     - What source data is needed (e.g., Excel sheets with specific required columns, credentials, or templates)?
   - **🚶 3. Step-by-Step Instructions:**
     - Clearly numbered guide from start to finish. Each step explains exactly one action.
   - **📊 4. Understanding the Results:**
     - A clear table of all generated output columns, values, or statuses with a plain explanation of what they mean.
   - **❓ 5. Common Questions & Troubleshooting (FAQ):**
     - The 3 to 5 most frequent stumbling blocks (e.g., *"What should I do if a column is missing?"*) and how the user can immediately help themselves.

4. **Standard Location:**
   - Save the finished manual by default as `USER_GUIDE.md` directly in the project directory so it is immediately accessible for the entire team.

---

## Creation Workflow

```mermaid
flowchart TD
    A["Trigger: /user-guide for project"] --> B["1. Analyze code & data structures"]
    B --> C["2. Identify: What does the user put in? What comes out?"]
    C --> D["3. Translate into clear everyday steps"]
    D --> E["4. Create output table & FAQ"]
    E --> F["5. Save as USER_GUIDE.md"]
```
