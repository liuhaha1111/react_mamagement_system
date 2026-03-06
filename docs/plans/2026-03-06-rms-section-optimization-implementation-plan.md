# RMS Teaching Section Optimization Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rewrite the React Management System teaching section with richer code and detailed explanations while preserving surrounding document content.

**Architecture:** Replace the target section in-place. Organize by layered architecture and use a fixed pedagogy pattern per module: principle -> near-complete code -> explanation. Keep self-study content out of this section.

**Tech Stack:** Markdown authoring, existing TypeScript/React project code as source of truth.

---

### Task 1: Capture target section boundaries

**Files:**
- Modify: `react_mamagement_system.md`

**Step 1: Write the failing test**
- N/A (documentation-only task).

**Step 2: Verify current boundaries**
- Locate start marker `## React Management System 项目实战教学（基于本文 React 基础）`.
- Locate end marker for section tail.

**Step 3: Minimal implementation**
- Prepare replacement content outline and keep surrounding content untouched.

**Step 4: Verify**
- Check section markers still exist once.

### Task 2: Rewrite section content

**Files:**
- Modify: `react_mamagement_system.md`

**Step 1: Write content skeleton**
- Add high-level headings and module order.

**Step 2: Add code and explanations**
- Insert near-complete code blocks for key modules.
- Add per-block explanatory bullets.

**Step 3: Verify readability**
- Ensure tables/code fences/headings render correctly.

### Task 3: Final consistency check

**Files:**
- Modify: `react_mamagement_system.md`

**Step 1: Validate no self-study content in target section**
- Confirm no added “自学版” continuation.

**Step 2: Verify document tail**
- Inspect tail and heading sequence for continuity.

**Step 3: Save**
- Keep only intended edits.
