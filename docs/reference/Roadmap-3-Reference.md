# Roadmap 3 – AI Agent Orchestration

**Reference document:** `docs/reference/Roadmap-3-Reference.md`

**Objective:** Integrate the existing Playwright BDD framework and seven reusable AI skills into a complete AI-driven requirement-to-execution workflow using Codex.

## Phase 1 – Agent Setup

### 1. Prerequisites

- Roadmap 1 – Working Playwright BDD framework
- Roadmap 2 – Seven validated reusable AI skills
- Roadmap reference documents
- Codex

### 2. Create framework guidelines

**File:** `docs/framework-guidelines.md`

Define how AI should work with the existing automation framework.

- Existing framework structure
- Coding standards
- Page objects, step definitions and fixtures
- Locator and assertion standards
- Component reusability
- Environment and test data management
- Execution commands

**Responsibility:** Defines how automation should be implemented.

### 3. Create requirement-to-execution workflow

**File:** `docs/requirement-to-execution-workflow.md`

Define how AI should process a new business requirement.

- Seven skills execution sequence
- Automatic skill selection
- Skill input and output mapping
- Validation and approval rules
- Conditions for automatic execution
- Conditions requiring user clarification
- Failure handling and limited retries
- Conditions for stopping the workflow
- Final execution summary

**Responsibility:** Defines what should happen and in which sequence.

### 4. Create AGENTS.md

**File:** `AGENTS.md`

Create the central instruction file for the AI agent at the project root.

- Agent responsibilities
- Framework guidelines reference
- Workflow document reference
- Reusable skills reference
- Automatic skill selection instructions
- Framework protection and reusability rules

**Responsibility:** Defines how the AI agent should operate inside the project.

## Relationship between orchestration files

``` mermaid
flowchart TD
 A[Codex] --> B[AGENTS.md]
 B --> C[Framework guidelines]
 B --> D[Workflow document]
 C --> E[Seven reusable AI skills]
 D --> E
 E --> F[Existing Playwright BDD Framework]
```

## Phase 2 – End-to-End Agent Validation

### 5. Provide a new business requirement

Provide a simple business requirement to Codex.

Example:

> Verify that a logged-in user can view all products on the Products page.

Instruct the agent to follow `AGENTS.md` and complete the requirement-to-execution workflow.

### 6. Validate the complete workflow

Verify that the AI agent correctly coordinates the existing skills.

- Verify automatic skill selection.
- Verify seven skills execution sequence.
- Verify input and output transfer between skills.
- Verify framework component reusability.
- Verify approval and validation rules.
- Verify automation implementation.
- Verify code review, execution and debugging.

## Complete requirement-to-execution flowchart

``` mermaid
flowchart TD
 A[New Business Requirement] --> B[AGENTS.md]
 B --> C[Skill 1 - Requirement Analysis]
 C --> D{Requirement clear?}
 D -- No --> E[Request clarification]
 E --> C
 D -- Yes --> F[Skill 2 - Test Scenario Design]
 F --> G[Skill 3 - BDD Feature Generation]
 G --> H[Skill 4 - Framework Impact Analysis]
 H --> I[Scope Validation and Approval]
 I --> J[Skill 5 - Automation Implementation]
 J --> K[Skill 6 - Code Review]
 K --> L[Skill 7 - Execution and Debugging]
 L --> M{Tests passed?}
 M -- Yes --> N[Final Execution Summary]
 M -- No --> O[Root cause analysis and retry validation]
 O -- Retry permitted --> P[Fix and review]
 P --> L
 O -- Unresolved or retry limit --> N
```

### 7. Review final results

The AI agent should provide a final summary containing:

- Business requirement coverage
- Scenarios implemented
- Existing components reused
- Files created or modified
- Code review results
- Test execution results
- Issues identified and resolved
- Pending issues, if any

**Outcome:** A reusable AI-driven Playwright BDD framework capable of processing new business requirements through a defined requirement-to-execution workflow.

## Standard Codex prompt – Roadmap 3

Refer to all three roadmap reference documents in `docs/reference/` and analyse my existing Playwright BDD framework and seven reusable AI skills.

Create `docs/roadmaps/Roadmap-3-AI-Agent-Orchestration.md` with a proper phase-wise and step-wise plan to create framework guidelines, the requirement-to-execution workflow and AGENTS.md.

Include end-to-end agent validation. Keep it simple and aligned with the existing framework. Follow this roadmap during implementation.

Do not start implementation until instructed.
