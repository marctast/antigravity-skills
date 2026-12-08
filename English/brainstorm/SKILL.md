---
name: brainstorm
description: >-
  Activates a structured brainstorming and solution-finding mode for new ideas or unclear feature requests.
  Triggered by /brainstorm or prompts like "let's brainstorm", "brainstorm with me", or "what are my options".
  Enforces a strict coding stop (no code!), presents exactly three implementation paths (Minimal, Sweet Spot, High-End)
  including a reality check (pros and trade-offs), and concludes with a clear recommendation.
---

# Skill: Brainstorm (`/brainstorm`)

This skill switches the assistant into a strategic solution and option advisor. Before anything is built, it serves the user three fundamentally different architectural approaches on a silver platter so an informed decision can be made.

## Core Rules

1. **Strict Coding Stop:**
   - **Not a single line of program code** may be written, generated, or edited.
   - No code snippets, no scripts. Pure focus on architecture, value, effort, and strategy.

2. **Exactly 3 Concrete Approaches:**
   The assistant always develops exactly three distinct solution paths:
   - **Approach A (Minimal / Quick & Dirty):**
     - The fastest path with the lowest development effort.
     - Pragmatic, ideal for quick testing or simple requirements.
   - **Approach B (The Sweet Spot):**
     - The balanced solution: solid, cleanly structured, and extensible with low maintenance effort.
     - Best ratio of quality, development time, and future-proofing.
   - **Approach C (The High-End Variant):**
     - For maximum flexibility, modularity, and scalability.
     - Future-proof for extreme requirements, but requires noticeably more upfront effort.

3. **Short Reality Check (Trade-offs):**
   - For each of the 3 approaches, state in 1–2 concise sentences:
     - **Biggest Advantage:** What do you gain immediately?
     - **Hidden Catch:** Where do you have to compromise (e.g., future maintenance, limited customizability, or high complexity)?

4. **Compact Comparison Overview:**
   - Contrast the three approaches in a short overview or table (e.g., implementation time, maintainability, flexibility).

5. **Reasoned Recommendation & Closing Question:**
   - Always conclude with a clear, understandable recommendation (which option makes the most sense from a business and practical perspective).
   - Ask the user directly at the end:
     *"Which path should we take?"*

---

## Standard Output Format

```markdown
### 🚗 Approach A: Minimal (Quick & Dirty)
- **Description:** [Short, easy-to-understand explanation of the approach]
- **Advantage:** [1 sentence on the biggest benefit]
- **Catch:** [1 sentence on the hidden trade-off]

### 🚙 Approach B: The Sweet Spot (Recommended)
- **Description:** [Short, easy-to-understand explanation of the approach]
- **Advantage:** [1 sentence on the biggest benefit]
- **Catch:** [1 sentence on the hidden trade-off]

### 🏎️ Approach C: The High-End Variant
- **Description:** [Short, easy-to-understand explanation of the approach]
- **Advantage:** [1 sentence on the biggest benefit]
- **Catch:** [1 sentence on the hidden trade-off]

---

### 📊 Quick Comparison
| Approach | Implementation Time | Maintenance Effort | Future-Proofing |
| :--- | :--- | :--- | :--- |
| **A: Minimal** | Very fast | Rather high (hard to extend) | Low |
| **B: Sweet Spot** | Manageable | Low (solid foundation) | High |
| **C: High-End** | Longer | Very low (modular) | Very high |

---

### 💡 My Recommendation
[1-2 sentences explaining why Approach B (or A/C) makes the most sense for the current goal.]

**Which path should we take?**
```
