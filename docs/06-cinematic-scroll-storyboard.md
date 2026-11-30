# MARKETVERSE — Cinematic Scroll Storyboard

**Status:** DRAFT / Ready for visual exploration  
**Version:** 0.1  
**Date:** 2026-11-30  
**Creative direction:** The Living System

## Intent

The public site should feel like a short guided film controlled by the visitor's natural scroll. The visitor is not watching a video file; the scene is composed of live text, vector shapes, diagrams, and optional 3D assets whose state follows scroll progress.

The story must demonstrate the product's value: MARKETVERSE helps people understand how economic systems connect and respond to change.

## Experience rules

- Native scroll stays in control. Do not hijack the wheel, lock the page, or force timed playback.
- The story remains understandable when scrolling quickly, slowly, backwards, or with reduced motion enabled.
- Every scene has readable text that exists independently of animation.
- Each visual transformation has a clear explanatory purpose.
- Keep the chapter count finite; use a visible chapter indicator and a clear exit/continue action.
- Prefer lightweight vector and CSS motion for the first implementation. 3D is an enhancement, not a requirement.
- Lazy-load heavy assets after the opening scene.
- Do not use market-price tickers or investment-return motifs as decorative UI.

## Proposed structure

Use one long story section with a sticky viewport and a sequence of chapter states. At a 900px viewport height, the full story can initially target approximately 5–6 viewport heights of scroll, then be tuned through usability testing.

| Chapter | Scroll segment (initial target) | Visual state | Copy / learning point |
|---|---:|---|---|
| 01 — The World | 0–16% | A dark spatial field resolves into a connected globe / system map | “The world is a system.” Economic life is connected. |
| 02 — The Connections | 16–34% | Nodes become households, production, institutions, and trade; relationships draw in | “Nothing moves alone.” A change in one area can affect others. |
| 03 — The Mechanism | 34–52% | Network morphs into a simple supply-and-demand model | “See what drives change.” Show one mechanism with clearly labeled assumptions. |
| 04 — The Experiment | 52–70% | A variable changes; the model highlights a before/after state | “Change one condition.” Demonstrate cause and effect with fictional teaching data. |
| 05 — Your Learning Path | 70–86% | Diagram resolves into layered beginner and advanced learning routes | “Start with what you know.” Shared foundations, optional depth. |
| 06 — Enter MARKETVERSE | 86–100% | Visual noise clears, wordmark and CTA become the focus | “Understand the system.” Open the learning workspace. |

Scroll percentages are a motion-design starting point, not fixed engineering requirements. Tune durations by testing with real page copy and user behavior.

## Scene-by-scene direction

### 01 — The World
- Start with a nearly empty, dark canvas.
- A soft cyan/lime signal appears and expands into a network of small points.
- The title enters as a stable typographic anchor.
- Avoid an extended preload or a forced cinematic intro.
- The scene should be meaningful as a static poster when motion is reduced.

### 02 — The Connections
- A limited number of labels attach to nodes: households, production, institutions, trade.
- Lines draw between nodes as the visitor scrolls.
- Highlight one relationship at a time; leave the rest subdued.
- Text explains that diagrams are simplified models, not a complete map of reality.

### 03 — The Mechanism
- The network reorganizes into a supply-and-demand illustration.
- Use clear axes, units, labels, and a concise note explaining assumptions.
- No live asset prices or market-prediction signals.
- Advanced learners may reveal an additional explanatory layer without changing the base scene.

### 04 — The Experiment
- Introduce one controlled input such as a fictional change in supply.
- The model reveals a before/after state.
- Describe the direction of change and the assumptions used.
- Do not imply that a simplified teaching model predicts real-world outcomes.

### 05 — Your Learning Path
- The system diagram becomes a map of concepts.
- Beginner path: foundations, vocabulary, simple examples, practice.
- Advanced path: assumptions, models, data interpretation, deeper scenarios.
- Show that both routes belong to the same learning system.

### 06 — Enter MARKETVERSE
- Reduce motion and simplify the composition.
- Present one unmistakable call to action: “Start exploring”.
- Secondary action may explain the learning loop.
- The CTA must remain visible and keyboard accessible.

## Technical implementation notes

### Preferred enhancement strategy
1. Build the complete page in semantic HTML with all copy and diagrams present.
2. Use CSS sticky positioning to hold the visual scene while adjacent scroll space advances the chapter.
3. Use CSS scroll-driven animations (animation-timeline and scroll/view timelines) for simple progress-linked opacity, transform, clip, and SVG states where browser support is adequate.
4. For complex multi-object scene orchestration, use a small JavaScript progress controller based on the scroll container's measured progress; update transforms/opacity without intercepting scroll input.
5. For 3D, use a lazy-loaded canvas scene only if it materially improves understanding. Keep a static SVG fallback.

### Reduced motion
- Honor prefers-reduced-motion: reduce.
- Replace scrubbed movement with discrete, low-motion chapter changes or static diagrams.
- Do not autoplay video or sound.
- Do not hide text behind movement.

### Performance
- Keep the initial hero critical path small.
- Defer large textures, 3D models, and nonessential scripts.
- Avoid per-frame layout reads and writes that cause jank.
- Prefer transform and opacity.
- Test on a mid-range laptop and a mobile device, not only a high-end desktop.
- Keep the learning workspace independent of the heavy public-site animation bundle.

## Figma storyboard deliverables

Create:
- One frame per chapter at 1440×900.
- One frame showing reduced-motion fallback.
- One annotated sequence map with progress ranges.
- A pinned-scene layout diagram showing the sticky viewport and scroll track.
- A mobile adaptation with shorter scene pacing and simplified visual density.
- Prototype links between chapter states using Smart Animate where useful; annotate that Smart Animate is a communication approximation, not the production scroll-linked behavior.

## Acceptance checklist

- [ ] Six scenes form one coherent story from problem to action.
- [ ] The user can understand the product proposition without completing the animation.
- [ ] Each scene explains a concept or product benefit.
- [ ] Backward scrolling reverses the scene state naturally.
- [ ] Reduced-motion mode retains all critical meaning.
- [ ] The sequence has a clear exit to the workspace.
- [ ] Mobile pacing and performance have been considered.
- [ ] No scene implies real financial outcomes or offers personal financial advice.

## References

- MDN — CSS scroll-driven animations: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations
- MDN — animation-timeline: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline
- Webflow — Scrollytelling guide: https://webflow.com/blog/scrollytelling-guide
- Research log: [04-research-log.md](04-research-log.md)
