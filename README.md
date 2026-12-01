# MARKETVERSE DESIGN PIPELINE

Modular AI-powered design and development pipeline.

## Project status

**Current stage:** Product Discovery + initial Figma exploration + connected browser learning-workspace prototype  
**Version:** 0.1  
**Date:** 2026-11-30  
**Platform:** Web  
**Audience:** Beginner and advanced learners  
**Visual direction:** Experimental / cinematic scrollytelling

## Product concept

MARKETVERSE is an interactive educational platform for understanding economics, financial literacy, business systems, and how markets and institutions work.

Its learning loop is:

**Learn → Visualize → Experiment → Explain → Master**

The product is designed as an educational experience. The MVP excludes real-money transactions and personalized financial recommendations.

## Project documentation

- [Product Discovery](docs/00-product-discovery.md)
- [Product Requirements](docs/01-product-requirements.md)
- [Information Architecture](docs/02-information-architecture.md)
- [Visual Direction](docs/03-visual-direction.md)
- [Research Log](docs/04-research-log.md)
- [Figma Handoff Brief](docs/05-figma-handoff.md)
- [Cinematic Scroll Storyboard](docs/06-cinematic-scroll-storyboard.md)
- [Figma Build Log](docs/07-figma-build-log.md)
- [Browser Scroll Prototype](docs/08-scroll-prototype.md)
- [Validation Plan](docs/09-validation-plan.md)
- [Learning Workspace Design Specification](docs/10-learning-workspace-design-spec.md)

## Design principle

The public website should use cinematic scroll storytelling: the page unfolds like a guided visual film, with scroll-linked scenes that reveal economic systems and cause-and-effect relationships.

The learning workspace should remain calm, fast, accessible, and task-focused.

## Workflow

1. Product Discovery
2. Product Requirements and Information Architecture
3. Design Direction and Design System
4. Figma exploration and prototype
5. Z.ai implementation
6. QA and validation

## Design system

- [Shared Figma and web token guide](design-system/README.md)
- [CSS tokens](design-system/tokens.css)

## Browser prototype

A dependency-free prototype is available in `prototype/`. The public landing page demonstrates the six-scene cinematic story; the separate learning workspace includes lessons, a concept map, a two-variable Scenario Lab, glossary search, and locally saved progress.

- [Run the prototype](prototype/README.md)
- [Open the public landing page source](prototype/index.html)
- [Open the learning workspace](prototype/app.html)
- [Workspace styles](prototype/app.css)
- [Workspace interactions](prototype/app.js)
- [Design tokens](design-system/tokens.css)
- [Prototype implementation notes](docs/08-scroll-prototype.md)

## Current design artifacts

- [Figma — MARKETVERSE Product & Visual Design](https://www.figma.com/design/87zVnmkO4KiEL4jAlk8u4m)

## Document status

All discovery and initial design materials are **DRAFT** until reviewed and approved. Figma currently contains the first editable public landing hero and learning-workspace dashboard. Remaining screens and the cinematic scroll storyboard are specified in the documents above.
