# MARKETVERSE — Learning Workspace Design Specification

**Status:** DRAFT / Browser prototype reference  
**Version:** 0.1  
**Date:** 2026-12-01

## Purpose

This document defines the first connected learning-workspace experience and provides the screen-level brief for the next Figma pass. The browser prototype demonstrates the flow; this specification is the design handoff baseline.

## Shared shell

- Fixed desktop navigation rail, with a compact mobile drawer.
- Sticky top bar showing current workspace context and learner mode.
- Main content uses a readable max-width and consistent spacing.
- Dark foundation shared with the public site, but with lower visual density.
- Motion is short and functional. The workspace does not use continuous cinematic scenes.
- Every page has a clear heading, context label, and one obvious primary action.

## 1. Overview dashboard

### Purpose
Orient returning learners and make the next meaningful action obvious.

### Required regions
- Page title and short supporting sentence.
- Three learning metrics: completed lessons, concepts explored, pathway progress.
- Continue-learning feature card.
- AI learning companion preview, clearly marked as unavailable until connected.
- Learning-path cards for Foundations, Business & Markets, and Data Literacy.

### Interaction states
- New learner with no completed lessons.
- Returning learner with one or more completed lessons.
- Empty or unavailable AI tutor state.

### Acceptance
- Metrics must be calculated from actual local progress or visibly marked as sample content.
- Dashboard must never display fabricated real user data.
- The next learning action is discoverable without scrolling.

## 2. Learn / pathway overview

### Purpose
Show a sequence from basic concepts to more advanced understanding.

### Required regions
- Pathway title and short description.
- Recommended starting path.
- Module list with titles, descriptions, duration estimates, and status.
- Clear distinction between available, completed, and planned modules.

### Acceptance
- Planned modules must not appear interactive unless they have content.
- A learner can identify the first available lesson.
- Beginner and advanced depth remain part of one curriculum architecture.

## 3. Lesson page

### Purpose
Teach one concept in a focused, readable space.

### Required regions
- Breadcrumb and lesson position.
- Lesson objective.
- Explanation broken into meaningful sections.
- One callout for the core concept.
- An everyday example.
- One knowledge check with explanatory feedback.
- Mark-complete action.
- Optional contextual tutor panel, visibly marked unavailable until connected.

### Interaction states
- Quiz unanswered.
- Incorrect answer with constructive explanation.
- Correct answer with a concise rationale.
- Lesson completion blocked until the knowledge check is passed.
- Lesson completed and reflected in local progress.

### Acceptance
- Lesson text is readable and accessible without animation.
- Correctness is not communicated by color alone.
- Completion is saved locally in the current prototype and described honestly as device-local.

## 4. Explore / concept map

### Purpose
Let learners follow relationships among economic participants and systems.

### Required regions
- Selectable concept nodes.
- Visual connections between nodes.
- Detail panel with a plain-language definition and related terms.

### Acceptance
- Concept selection works with pointer and keyboard.
- The active selection is visibly identified.
- Definitions are consistent with the glossary.

## 5. Scenario Labs

### Purpose
Allow learners to test a simplified model and inspect the consequences of changing assumptions.

### Current model
The browser prototype uses a linear teaching model:

- Demand: Qd = 100 + D − P
- Supply: Qs = 20 + S + P
- Equilibrium price index: P = 40 + (D − S) / 2
- Equilibrium quantity index: Q = 60 + (D + S) / 2

Where:
- D is a fictional demand shift.
- S is a fictional supply shift.
- P and Q are indices, not real prices or quantities.

### Required regions
- Scenario description and model assumptions.
- Supply and demand controls.
- Chart with axis labels, curves, and equilibrium point.
- Price and quantity index results.
- Plain-language interpretation.
- Reflection prompt.
- Reset to baseline action.

### Acceptance
- Both controls update the chart and explanation.
- Baseline case returns to P = 40 and Q = 60.
- The model is clearly labeled as simplified and fictional.
- The result is not described as a real-world forecast or recommendation.

## 6. Knowledge Base / glossary

### Purpose
Give learners a searchable reference for key concepts.

### Required regions
- Search field.
- Term cards with category, definition, and concise explanation.
- Useful no-results state.

### Acceptance
- Search matches term, category, and definition.
- Empty state appears when there are no matches.
- Definitions use the same terminology as lessons and Explore.

## 7. My Progress

### Purpose
Show learning completion without pressure or speculative performance framing.

### Required regions
- Pathway completion ring or bar.
- Completed and upcoming module rows.
- Clear explanation of how progress is calculated.
- Local-storage disclosure in the browser prototype.

### Acceptance
- Only completed lessons affect completion.
- No punitive streaks, return pressure, or leaderboards.
- Device-local progress is not presented as account-synced.

## Responsive requirements

### Desktop
- Full navigation rail.
- Multi-column dashboard and lab layout.
- Lesson reading column with an optional side reference panel.

### Tablet
- Narrower navigation or collapsible rail.
- Stack panels where the columns become cramped.
- Keep model controls adjacent to, or clearly ordered before, their results.

### Mobile
- Drawer navigation.
- Single-column dashboard, lesson, glossary, and lab.
- Large touch targets.
- Chart remains legible; controls should not be hidden in a hover state.
- Keep all explanations and disclaimers visible.

## Figma page plan

When editable Figma operations are available, create:
1. 00 — Foundations & Components
2. 01 — Public Website
3. 02 — Learning Workspace
4. 03 — Lesson Experience
5. 04 — Scroll Storyboard
6. 05 — Scenario Labs
7. 06 — Explore & Knowledge Base
8. 07 — Responsive & Accessibility

Use the current browser prototype as a behavior reference, not as a flattened screenshot to import. Rebuild screens using editable Figma text, components, shapes, and variables.

## Current implementation boundary

Implemented in the browser prototype:
- Overview dashboard.
- One starter pathway.
- One lesson with a knowledge check.
- Interactive concept map.
- Two-variable Scenario Lab.
- Searchable glossary.
- Local progress state.

Not implemented:
- Authentication or cloud accounts.
- Server-side progress sync.
- AI tutor connection.
- Full curriculum content beyond the starter lesson.
- Production analytics or user management.
- Production Figma storyboard and remaining screen pages.
