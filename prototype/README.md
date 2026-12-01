# MARKETVERSE scroll experience prototype

A dependency-free browser prototype of the **The Living System** cinematic landing-page direction.

## Run locally

From the repository root on Windows:

```powershell
py -m http.server 8080
```

Then open:

`http://localhost:8080/prototype/`

If the Python launcher is unavailable, install Python or use another static file server. No npm install or build step is required.

## What to inspect

1. Scroll from the hero into the six-chapter story.
2. Watch the sticky visual stage update as each chapter becomes active.
3. In chapter 04, move the supply slider and observe the teaching-model explanation.
4. Continue to the Explorer and Analyst learning paths.
5. Test the page at mobile widths.
6. Enable reduced motion in the operating system/browser and revisit the page.

## Implementation notes

- The page uses native scrolling; it does not hijack wheel or touch input.
- The visual stage is sticky while the chapter text advances.
- Scene changes are driven by IntersectionObserver, with a fallback for older browsers.
- The top progress indicator uses CSS scroll timelines where supported and JavaScript otherwise.
- The interactive supply scenario uses fictional teaching assumptions. It is not a market forecast and does not provide financial advice.
- The page honors prefers-reduced-motion and does not autoplay sound.
- The visual system uses native HTML, CSS, and inline SVG; it has no external runtime dependencies.

## Files

- `index.html` — semantic page structure and SVG scene system
- `styles.css` — responsive visual system and motion behavior
- `story.js` — chapter transitions, page progress, and scenario control
- `../design-system/tokens.css` — initial MARKETVERSE web tokens

This is a concept prototype, not a production-ready learning platform. Authentication, lesson content, persistence, analytics, and the full Scenario Labs engine are not connected.


## Learning workspace

Open `http://localhost:8080/prototype/app.html` to explore the first connected product workspace.

The workspace includes:
- Overview dashboard
- Starter learning path
- First lesson with a knowledge check
- Interactive concept map
- Scenario Lab with supply and demand controls
- Searchable glossary
- Local learning progress

Lesson completion is saved in this browser using localStorage. No account or backend is connected.
