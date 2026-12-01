# MARKETVERSE — Browser Prototype

**Status:** DRAFT / Concept prototype created  
**Version:** 0.1  
**Date:** 2026-12-01

## Purpose

This prototype gives the cinematic scroll direction a working browser form while Figma editing is temporarily blocked by the connected Starter plan's tool-call limit.

It demonstrates the intended experience with native HTML, CSS, inline SVG, and a small JavaScript controller. It does not replace the Figma design deliverables.

## Prototype entry

- [Open prototype source](../prototype/index.html)
- [Prototype run guide](../prototype/README.md)
- [CSS design tokens](../design-system/tokens.css)

## Experience structure

1. Hero — The world is a system.
2. The world — A connected economic system is introduced.
3. The connections — Households, businesses, institutions, and trade become visible as a network.
4. The mechanism — A supply-and-demand model explains an illustrative equilibrium.
5. The experiment — A fictional supply-change slider updates the explanatory model.
6. Your learning path — Explorer and Analyst routes are presented.
7. Enter MARKETVERSE — A final call to action.

The scrolling story uses a sticky visual stage beside the chapter copy. The stage changes as the reader moves through the chapter sequence.

## Implementation

- IntersectionObserver selects the active chapter.
- CSS transitions change the active SVG scene.
- The top progress line uses CSS scroll timelines where supported and a requestAnimationFrame fallback otherwise.
- Native scrolling is preserved. No wheel or touch hijacking is used.
- A reduced-motion mode minimizes transitions and keeps content visible.
- The prototype has no external JavaScript dependencies or remote asset requirements.

## Scenario model boundaries

The supply-change interaction is a simplified educational illustration. It assumes demand remains constant and all other conditions are held equal. It shows directional relationships only; it is not intended to forecast an actual market or support a financial decision.

## Visual system

The web prototype uses CSS tokens aligned with the initial Figma exploration:
- Background: #080B12
- Elevated surface: #111827
- Secondary surface: #182234
- Primary text: #F3F6FA
- Secondary text: #A7B3C4
- Cyan: #75E6F5
- Lime: #C7F36B
- Violet: #A99BFF

Typography targets Space Grotesk for display and Inter for interface/body copy, with system fallbacks.

## Known limitations

- The prototype is not wired to authentication, saved progress, a backend, or an AI tutor.
- Chapter changes are discrete scene transitions, not a continuous rendered video timeline.
- The scenario slider demonstrates a directional teaching assumption, not calibrated economic estimates.
- Mobile and reduced-motion behavior require hands-on browser testing on target devices.
- The initial Scenario Labs screen remains a Figma design deliverable; this browser prototype's scenario control is part of the landing story.

## Next validation

- Test the story with at least one beginner and one more experienced learner.
- Check whether a visitor can explain the product proposition after the first two chapters.
- Test scene changes on desktop and mobile, including reverse scroll.
- Verify contrast, keyboard focus, screen-reader labels, and reduced-motion behavior.
- Compare the Figma storyboard with the browser prototype and update both from the same scene definitions.


## Learning workspace extension (2026-12-01)

A second, separate browser entry point was added:
- `prototype/app.html`
- `prototype/app.css`
- `prototype/app.js`

It contains an Overview dashboard, structured Learn view, first Lesson with a knowledge check, Explore concept map, Scenario Labs, searchable Knowledge Base, and Progress view. The completed lesson is stored locally in the browser. The AI tutor is a visual placeholder and is not connected to a model or backend.

The Scenario Lab uses the following illustrative linear equations:
- Demand: Qd = 100 + D − P
- Supply: Qs = 20 + S + P
- Equilibrium price index: P = 40 + (D − S) / 2
- Equilibrium quantity index: Q = 60 + (D + S) / 2

Here D and S are fictional index shifts, and P and Q are indices. These outputs are teaching examples, not real-world estimates or forecasts.
