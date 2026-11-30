# MARKETVERSE — Information Architecture

**Status:** DRAFT  
**Version:** 0.1  
**Date:** 2026-11-30

## 1. Product structure

The experience has two connected environments:

1. **Public discovery site** — introduces the product and explains its learning philosophy through a cinematic scroll narrative.
2. **Learning workspace** — supports repeat learning sessions with stable navigation and task-oriented layouts.

The two environments share the same visual identity, typography, color tokens, and motion language, but do not share the same interaction density.

## 2. Primary navigation

- Home
- Learn
- Explore
- Labs
- Glossary
- My Progress

Account and settings are secondary navigation items.

## 3. Sitemap

    MARKETVERSE
    ├── Public site
    │   ├── Home / cinematic story
    │   ├── How it works
    │   ├── Learning paths
    │   └── Enter workspace / sign in
    └── Learning workspace
        ├── Dashboard
        │   ├── Continue learning
        │   ├── Recommended next step
        │   ├── Recent activity
        │   └── Progress snapshot
        ├── Learn
        │   ├── Learning path overview
        │   ├── Domain overview
        │   ├── Module overview
        │   └── Lesson
        │       ├── Explanation
        │       ├── Visual model
        │       ├── Knowledge check
        │       └── Reflection
        ├── Explore
        │   ├── Concept map
        │   ├── Economic systems
        │   └── Data stories
        ├── Labs
        │   ├── Scenario library
        │   ├── Scenario workspace
        │   └── Results and reflection
        ├── Glossary
        │   ├── Search
        │   └── Term detail
        ├── My Progress
        │   ├── Skill map
        │   ├── Completed lessons
        │   └── Review suggestions
        └── Account
            ├── Learning preferences
            └── Privacy and accessibility

## 4. Key page purposes

### Public home
A short, memorable story that demonstrates the product's thesis: economic systems are connected and can be understood. The final action should lead directly to a starter path, not to an overwhelming catalogue.

### Dashboard
A calm operational hub. Show what the learner was doing, what is next, and where help is available. Avoid dense analytics or market-terminal styling.

### Learning path
A map of concepts and dependencies. Clearly distinguish required foundations from optional advanced branches.

### Lesson
A focused learning surface. Keep the primary explanation, visual model, and next action in a predictable order. Use progressive disclosure for deeper technical notes.

### Explore
A visual space for following relationships across concepts. It should complement the curriculum rather than duplicate the lesson catalogue.

### Labs
A guided scenario environment. Keep the scenario goal, inputs, output visualization, and explanation visible together. Make reset and compare actions easy to find.

### AI tutor
A contextual assistance surface available from lessons and labs. It should know the current lesson and provide explanations or hints without interrupting the main task.

## 5. Primary user journeys

### Journey A — New beginner
Public home → Start learning → Goal / level setup → Recommended foundation path → First lesson → Knowledge check → Dashboard.

### Journey B — Advanced learner
Public home or direct sign-in → Diagnostic / choose a domain → Advanced topic → Technical explanation → Scenario lab → Results and reflection → Progress map.

### Journey C — Learner needs help
Lesson or lab → Ask tutor → Choose explanation depth / ask a question → Receive grounded explanation → Return to exact point in lesson.

### Journey D — Learner explores a concept
Explore → Select a concept node → View relationship map → Open linked lesson → Try related scenario.

## 6. Navigation rules

- Keep primary navigation stable in the learning workspace.
- Use breadcrumbs for deep curriculum levels.
- Preserve the learner's position when opening a glossary definition or tutor panel.
- Do not use scroll-driven transitions to navigate between essential workspace tasks.
- Every major empty state should offer a meaningful next action.
- Use consistent names for concepts across lesson pages, visualizations, labs, and glossary entries.

## 7. Content hierarchy

Domain → Pathway → Module → Lesson → Concept → Practice → Reflection.

A concept can appear in more than one pathway. Reuse a single canonical concept definition and connect it to multiple learning contexts rather than creating duplicate terms.

## 8. Responsive behavior

- Desktop: full learning navigation, wider visualizations, optional side panel for the tutor.
- Tablet: compact navigation and stacked content panels.
- Mobile: simplified navigation, single-column lesson flow, touch-friendly controls, and reduced visual complexity.

Do not assume the desktop cinematic landing page can be transferred unchanged to mobile. Mobile storytelling needs shorter scenes, lower asset weight, and touch-appropriate pacing.
