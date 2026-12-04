---
name: requirement-analysis
description: Analyze business requirements before test design by extracting acceptance criteria, assumptions, dependencies, and critical questions.
---

# Requirement Analysis

## Purpose
Turn a business requirement into clear, bounded analysis for test design.

## Input
A business requirement and any supplied product context, existing behavior, or acceptance information.

## Instructions
1. Restate the requested outcome and affected product area.
2. Separate stated facts from assumptions.
3. Write observable, independently verifiable acceptance criteria with stable IDs.
4. List dependencies, constraints, and missing information.
5. Mark gaps as blocking or non-blocking. Ask concise questions for blocking gaps; label non-blocking assumptions.
6. Return the analysis without designing test cases.

## Rules
- Do not invent behavior, data, or acceptance criteria.
- Preserve user scope and terminology.
- Do not write Gherkin, automation code, or project files.
- If a blocking question remains, state that scenario design should wait for its answer.

## Output
Requirement summary, scope, acceptance criteria, facts and assumptions, dependencies, open questions with blocking status, and readiness for scenario design.

## Validation criteria
- Criteria are observable and traceable to the supplied requirement.
- Facts and assumptions are distinguished.
- Critical gaps are surfaced instead of guessed.
- No scenarios, Gherkin, code, or file edits are included.