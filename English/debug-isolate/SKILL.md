---
name: debug-isolate
description: >-
  Activates an isolated, minimally invasive debugging workflow for errors, unexpected behavior, or bug reports.
  Triggered by /debug-isolate, /debug, or prompts like "fix this bug" or "find the bug".
  Enforces an immediate freeze on production code, an isolated reproduction script in the terminal,
  a clear root-cause analysis, a minimally invasive fix, and a clean verification check.
---

# Skill: Debug & Isolate (`/debug-isolate`)

This skill enforces a high-precision, low-risk troubleshooting process following a lab-testing approach. Instead of frantically tinkering with production code, the bug is reproduced in isolation, understood, and fixed with minimal risk.

## Core Rules

1. **Freeze on Production Code (Quarantine):**
   - When a bug is reported, modifying existing project files right away is strictly forbidden.
   - No premature edits, no trial-and-error experiments in real code.

2. **Reproduction & Isolation (The Lab Test):**
   - First build a minimal, standalone reproduction script (e.g., `reproduce_issue.py`, `reproduce_issue.js`) or a targeted test case.
   - This script must reliably reproduce the bug isolated from the rest of the application and without external dependencies.
   - Run the script in the terminal and demonstrate that it fails reproducibly (red state).

3. **Understandable Root Cause Analysis:**
   - Analyze the exact root cause: explain the **WHY**, not just the **WHERE**.
   - Avoid raw stack traces or confusing system messages. Translate the error into clear, everyday logic (e.g., *"The discount calculator crashes because it encounters an empty date field for new customers and tries to calculate a time span with it"*).

4. **Minimally Invasive Fix (Keyhole Surgery):**
   - Make only the smallest, most precise code change that resolves the issue at its root.
   - No unnecessary refactoring, no formatting changes in unrelated files.

5. **Verification & Sign-Off:**
   - Run the reproduction script again in the terminal.
   - The error must be provably gone (green state).
   - Briefly check that no unintended side effects were introduced elsewhere.
   - Only report completion once the verification test passes cleanly.

---

## 5-Step Process Flow

```mermaid
flowchart TD
    A["Bug reported"] --> B["1. Quarantine: Hands off production code"]
    B --> C["2. Run isolation script in terminal (RED)"]
    C --> D["3. Root cause analysis (WHY is it happening?)"]
    D --> E["4. Apply minimally invasive fix"]
    E --> F["5. Re-run isolation script (GREEN)"]
    F -->|Error still present| E
    F -->|Passed & no side effects| G["Report completion to user"]
```

---

## Final Report to the User
The final report must follow this structure:
1. **The Problem (Clear Root Cause):** What went wrong and why?
2. **The Lab Test:** Confirmation that the bug was isolated and reproduced in a test.
3. **The Solution:** Brief explanation of the minimal fix.
4. **Verification Result:** Confirmation that the reproduction script now passes cleanly (green).
