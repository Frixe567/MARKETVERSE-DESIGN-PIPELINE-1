# MARKETVERSE — Initial Product Requirements

**Status:** DRAFT  
**Version:** 0.1  
**Date:** 2026-11-30  
**Source:** Product Discovery baseline

## 1. Product outcome

Help a learner move from curiosity to demonstrated understanding of economic and financial concepts through structured learning, visual models, scenario practice, and guided reflection.

## 2. Primary users

### Beginner learner
Needs a simple starting point, understandable language, confidence-building feedback, and a visible route forward.

### Advanced learner
Needs deeper explanations, transparent assumptions, analytical tools, and more complex scenarios without being forced through basic content.

## 3. MVP functional requirements

### FR-01 — Onboarding and learner profile
- Ask for learning goals and a self-reported starting point.
- Offer an optional short diagnostic.
- Recommend a first pathway.
- Allow users to revise their preferences later.

**Acceptance:** A new learner can reach a relevant first lesson without completing a long questionnaire. The recommendation must be explainable and editable.

### FR-02 — Learning dashboard
- Show current pathway, next lesson, recent activity, and progress.
- Provide direct access to Learn, Explore, Labs, and Glossary.
- Present progress in terms of completed concepts and demonstrated skills.

**Acceptance:** The next useful action is visible immediately. Empty states explain how to begin.

### FR-03 — Learning pathways
- Organize content into domains, modules, lessons, and skills.
- Indicate prerequisites and optional advanced depth.
- Support a beginner route and an advanced route through shared content.

**Acceptance:** A learner can see where a topic sits in the wider learning map and can revisit completed material.

### FR-04 — Lesson experience
Each lesson should include:
- Learning objective.
- Explanation with examples.
- Key vocabulary.
- One visual model or illustration where useful.
- One practice question or short activity.
- A recap and suggested next step.

**Acceptance:** The learner can complete the lesson with keyboard or pointer, and the page remains understandable when animation is disabled.

### FR-05 — Interactive visualizations
- Allow learners to inspect relationships between variables.
- Provide labels, units, legends, and explanatory text.
- Make input changes reversible.
- Explain what changed and why.

**Acceptance:** A visualization is never the only way to access essential information; a textual explanation or data alternative is provided.

### FR-06 — Scenario Labs
- Provide controlled learning scenarios using fictional or clearly labeled historical teaching data.
- Let users change a small number of defined assumptions.
- Display outcomes and explain cause-and-effect relationships.
- Include a reflection question.

**Acceptance:** A lab teaches an economic mechanism, does not execute real transactions, and does not present its output as a prediction or recommendation.

### FR-07 — AI learning companion
- Explain concepts at different levels of depth.
- Offer hints, examples, and Socratic follow-up questions.
- Use approved learning materials as its preferred knowledge base.
- Cite or link source material when available.
- State uncertainty and correct misconceptions respectfully.

**Acceptance:** The tutor does not claim to know a learner's real financial situation, does not provide personalized financial recommendations, and does not fabricate citations.

### FR-08 — Progress and review
- Record completed lessons and knowledge checks.
- Show a learner's stronger and weaker topics.
- Suggest review based on learning evidence.
- Avoid punitive streaks or manipulative notifications.

**Acceptance:** Progress indicators describe learning activity or demonstrated skill, not investment performance or wealth.

### FR-09 — Glossary and search
- Search key terms and definitions.
- Link definitions to relevant lessons.
- Provide beginner-friendly and deeper explanations where appropriate.

**Acceptance:** Search results have clear labels and meaningful empty states.

## 4. Non-functional requirements

- Responsive layouts for desktop, tablet, and mobile.
- Keyboard navigation and visible focus states.
- Semantic structure and accessible labels.
- Respect reduced-motion preferences.
- Provide fallback content when advanced animation features are unavailable.
- Optimize motion for smoothness; prioritize transform and opacity where feasible.
- Lazy-load heavy visual assets and avoid blocking core learning content.
- Do not require WebGL or high-end graphics hardware for essential tasks.
- Show loading, empty, success, and error states.
- Keep educational claims traceable to credible sources.
- Protect account and learning-progress data; collect only what is needed.

## 5. Out of scope for MVP

- Brokerage integrations and real-money transactions.
- Personalized investment or trading recommendations.
- Live asset execution, leverage mechanics, and return-based competitions.
- Public social feeds or user-to-user messaging.
- Large open-ended course marketplace.
- Complex subscription and payment infrastructure before product validation.
- Advanced 3D experiences inside every authenticated screen.

## 6. Initial content strategy

Build one end-to-end pathway before expanding the catalogue. Recommended pilot pathway:

**How an economy works**
1. Scarcity and choice.
2. Incentives and opportunity cost.
3. Supply, demand, and price.
4. Production, costs, and productivity.
5. Inflation and purchasing power.
6. Employment and economic growth.
7. How policy and institutions influence the system.
8. Capstone scenario: explain how several variables interact.

Each module should include a learner objective, a short explanation, a visual model, a check for understanding, and a reflection.

## 7. MVP release gates

### Gate A — Product coherence
A complete learning path, an understandable information architecture, and a defined learner journey exist.

### Gate B — Design readiness
Core screens, responsive behavior, components, interaction states, and accessibility rules are specified.

### Gate C — Build readiness
Each MVP feature has acceptance criteria, content requirements, and a clear implementation boundary.

### Gate D — Learning validation
A small usability test confirms that learners can start, understand a concept, complete a scenario, and explain what they learned.

## 8. Open decisions

- First launch language and regional curriculum.
- Authentication requirements for the first prototype.
- AI tutor availability and usage limits.
- Source and licensing policy for educational content and data.
- Whether the first prototype should use entirely static sample data or a small curated dataset.

Do not mark these decisions as approved until validated.
