# MARKETVERSE — Visual Direction

**Status:** DRAFT  
**Version:** 0.1  
**Date:** 2026-11-30  
**Direction:** Experimental / Cinematic / Editorial / Analytical

## 1. Creative thesis

**Make the invisible systems of the economy visible.**

The interface should feel like an intelligent digital observatory: a place where complex systems become understandable through space, movement, data, and carefully composed explanations.

The visual language should be distinctive and cinematic without looking like a speculative trading terminal or a generic neon dashboard.

## 2. Art direction

Working direction name: **The Living System**.

Visual ingredients:
- Deep graphite and midnight surfaces.
- Fine grid structures and restrained data marks.
- Large editorial typography.
- Spatial diagrams and connected nodes.
- Atmospheric gradients used as depth, not decoration.
- Selective luminous accents to identify relationships and active states.
- Occasional dimensional objects or abstract 3D scenes.
- High-contrast, legible text and calm reading surfaces.

Avoid:
- Constant neon glow on every control.
- Dense ticker-like layouts.
- Decorative charts that imply financial advice.
- Excessive glassmorphism.
- Overloaded motion and long intro loaders.
- Visual imitation of another brand's exact layouts or assets.

## 3. Initial visual tokens — provisional

These are exploration values for the first Figma direction, not final approved tokens.

### Color
- Background / deep: #080B12
- Surface / elevated: #111827
- Surface / soft: #182234
- Primary text: #F3F6FA
- Secondary text: #A7B3C4
- Accent / electric cyan: #75E6F5
- Accent / signal lime: #C7F36B
- Accent / violet: #A99BFF
- Divider: rgba(195, 211, 232, 0.14)

Use accent colors semantically and sparingly. Never rely on color alone to communicate status or meaning.

### Typography
Explore a modern sans-serif family such as Geist or Manrope for interface and body copy. Pair with a restrained editorial display face only if it improves the storytelling hierarchy.

Principles:
- Strong headline scale and compact navigation.
- Comfortable reading width for lessons.
- Tabular numerals for quantitative values.
- Clear hierarchy between labels, annotations, and explanations.
- Avoid tiny all-caps text for essential information.

### Layout
- 12-column desktop grid.
- Generous margins in cinematic scenes.
- Tighter, consistent spacing in the learning workspace.
- Use a spacing scale rather than arbitrary one-off values.
- Use cards only when grouping information is meaningful.

## 4. Motion system: cinematic scrollytelling

The landing page should progress like a visual film whose playback head is the visitor's scroll position.

### Core patterns
1. **Pinned scene:** a scene remains in view while its internal state changes.
2. **Scroll scrub:** a visual sequence advances or reverses with scroll progress.
3. **Layered parallax:** foreground and background move at different, restrained rates.
4. **Progressive reveal:** labels, diagrams, and data appear in a deliberate order.
5. **Morphing model:** one visual system transforms into another to express a conceptual relationship.
6. **Chapter transition:** a short transition signals a new section without hiding navigation.

### Proposed landing story
- Chapter 01 / A world of systems: an abstract connected globe or field of nodes.
- Chapter 02 / The forces beneath the surface: the nodes resolve into a supply-demand and production network.
- Chapter 03 / Change one variable: a model shows how one condition propagates through a system.
- Chapter 04 / Learn to read the signals: data becomes a structured lesson.
- Chapter 05 / Choose your depth: beginner and advanced pathways appear.
- Chapter 06 / Enter MARKETVERSE: a clear, high-contrast call to action.

### Motion rules
- Scroll must remain native and reversible.
- Never hijack wheel or touch input.
- No essential content may be available only during animation.
- Respect prefers-reduced-motion and offer a stable non-animated version.
- Keep scenes short enough that users do not feel trapped.
- Provide progress cues where a long sequence is used.
- Do not play sound automatically.
- Use motion to explain causal relationships, not to decorate every section.

## 5. Workspace motion

The authenticated product is not a continuous cinematic experience. Use:
- Short transitions between related states.
- Clear feedback after actions.
- Subtle reveals for charts and concept maps.
- Stable layouts for lessons, forms, and scenario controls.
- No motion that delays access to core content.

## 6. Accessibility and performance

- Ensure text/background contrast.
- Preserve keyboard focus visibility.
- Make scroll scenes understandable with motion disabled.
- Provide captions or descriptions for meaningful visualizations.
- Keep key facts in HTML text, not baked into images.
- Lazy-load nonessential 3D and video assets.
- Provide a static or lightweight fallback for devices that cannot render advanced scenes.
- Test on mid-range devices, not only high-end desktop hardware.
- Prefer transform and opacity for motion where possible.

## 7. Figma exploration plan

Create three related but distinct design explorations:
- **A. Cinematic editorial:** strongest story and visual atmosphere.
- **B. Analytical observatory:** more diagrammatic, grid-based, and data-oriented.
- **C. Hybrid learning world:** cinematic landing page with a calm, highly usable learning workspace.

Recommendation to test first: C. It best reconciles the desired immersive first impression with repeated learning tasks.

## 8. Approval criteria

A direction is ready for approval when:
- The landing page feels distinctive and coherent from first scene to final CTA.
- The visual metaphor supports the product story.
- The learning workspace remains readable and task-focused.
- Beginner and advanced learning depths feel part of one brand.
- Motion can be disabled without losing meaning.
- Layout and motion adapt across desktop, tablet, and mobile.
