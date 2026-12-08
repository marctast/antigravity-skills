---
name: safe-build-and-test
description: >-
  Use this skill for every programming task where new code is written, modified, or refactored.
  It enforces building an isolated test harness with sample data (mock data), autonomous terminal execution
  and error fixing until all tests pass, and a comprehensive security check before reporting completion.
---

# Safe Build & Test Skill

This skill ensures that all written or modified code is thoroughly tested for functionality and security before delivery. It works like a protected test track with a built-in safety inspection.

## Core Rules

1. **No Code Without a Test Harness:** Every new or modified piece of code must be verified using an isolated test script with realistic sample data (mock data).
2. **Autonomous Error Fixing in the Terminal:** Tests must be executed in the terminal. If errors occur, the assistant analyzes and fixes them independently until all tests pass ("green").
3. **Mandatory Security Check:** Before completion, the code must be systematically checked for common security vulnerabilities.
4. **Transparent Sign-Off:** The user is only notified once both functional tests and the security check have passed. The report includes an easy-to-understand summary of the tests and inspection results.

---

## 4-Phase Workflow

### Phase 1: Test Harness & Sample Data (Mock Data)
- Build a dedicated test harness for the new or modified component (e.g., `test_harness.py`, `test_harness.js`, or language-specific unit tests).
- Use **mock data** (simulated database records, API responses, or user inputs) so tests run completely independent of external services and without side effects.
- Cover at least the following cases:
  - **Happy Path:** Valid inputs produce the expected result.
  - **Edge Cases:** Empty inputs, maximum values, null values, or unexpected data types.
  - **Error Handling:** Invalid inputs are caught cleanly and in a controlled manner.

### Phase 2: Autonomous Execution & Error Fixing
- Run the test harness directly in the terminal (e.g., via `python <testfile>`, `node <testfile>`, `npm test`, etc.).
- **Error Loop:**
  1. If a test fails, analyze the root cause precisely.
  2. Adjust the code or the harness in a targeted way.
  3. Re-run the test.
  4. Repeat this step until 100% of tests pass.

### Phase 3: Security Check (Security Audit)
Inspect the code against the following checkpoints:
- **SQL / Command Injection:** Are parameterized queries / prepared statements used? Are any command strings constructed dynamically?
- **Input Validation & Sanitizing:** Are all external parameters (form inputs, URL parameters, file uploads) validated for type, format, and allowed characters?
- **Secrets & Credentials:** Are there any passwords, API keys, or tokens in the code? (Must never be hardcoded; must be loaded via environment variables such as `.env`).
- **File Paths & Directory Traversal:** Are file names and paths sanitized so attackers cannot access protected system folders?
- **Dependencies & Libraries:** Are only trustworthy and necessary packages used?
- **Information Leaks:** Are internal system details or stack traces hidden on errors so attackers cannot probe system internals?

### Phase 4: Final Report for the User
Once tests and the security check have passed, provide a clear, stakeholder-friendly summary:
1. **What was tested:** Brief list of the verified features and test scenarios (including edge cases).
2. **What was checked for security:** Brief confirmation of the verified safeguards (e.g., SQL protection, secrets check, input validation).
3. **Test Result:** Confirmation of the clean, error-free test run.
