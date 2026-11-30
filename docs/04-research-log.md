# MARKETVERSE — Research Log

**Status:** DRAFT / Initial desk research  
**Version:** 0.1  
**Date:** 2026-11-30

This log separates observed source information from product hypotheses. It is not a complete market sizing study or a substitute for interviews and usability tests.

## 1. Learner need: financial and economic literacy

### OECD — Student financial literacy
The OECD's PISA 2022 financial-literacy overview reports that, across the 14 OECD countries participating in that assessment, an average of 18% of students did not reach the baseline proficiency level. It also reports that students engage in financial activities from a young age and that financial literacy is associated with more informed financial behavior.

**Product implication:** Foundational economic and financial concepts should be approachable, practical, and connected to everyday decisions. MARKETVERSE should teach understanding and risk awareness rather than encourage product use or speculation.

Source: https://www.oecd.org/en/topics/student-financial-literacy.html

### OECD — PISA 2022 Results, Volume IV
The OECD report covers financial literacy among 15-year-old students and discusses basic concepts, real-life application, learning exposure, and differences in proficiency.

**Product implication:** Design for a progression from basic vocabulary and everyday contexts to applying concepts in unfamiliar situations. Short knowledge checks should test understanding, not recall alone.

Source: https://www.oecd.org/en/publications/pisa-2022-results-volume-iv_5a849c2a-en.html

## 2. Learning product patterns

### Khan Academy — Financial Literacy
The course is organized into units such as budgeting and saving, consumer credit, financial goals, loans and debt, insurance, investments and retirement, scams and fraud, careers, employment, taxes, and banking. It includes skills, quizzes, and course challenges.

**Observed pattern:** A broad curriculum can be made navigable through units, skills, practice, and checks for understanding.

**Opportunity hypothesis:** MARKETVERSE can connect a structured curriculum more directly to interactive models and scenario-based application.

Sources:
- https://www.khanacademy.org/college-careers-more/financial-literacy
- https://www.khanacademy.org/college-careers-more/personal-finance

### Coursera — Finance learning formats
Coursera describes courses with video lectures, assignments, peer-reviewed work, and community discussion, alongside Guided Projects and specialization pathways.

**Observed pattern:** Learners are offered multiple levels of structure, from individual projects to longer learning programs.

**Opportunity hypothesis:** MARKETVERSE can make the bridge between explanation, visual exploration, and applied scenario practice a core product loop rather than a separate project format.

Sources:
- https://www.coursera.org/browse/personal-development/finance
- https://www.coursera.org/browse/business/finance

## 3. Scrollytelling and scroll-driven interfaces

### MDN — CSS scroll-driven animations
MDN describes scroll-driven animation timelines that link CSS animation progress to scroll position or to an element's visibility within a scroll container.

**Technical implication:** The landing page can use scroll progress to reveal or transform visual states. This should be progressively enhanced and tested across the actual target browsers.

Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations

### MDN — animation-timeline
MDN marks the animation-timeline feature as Baseline 2026, while noting that older devices and browsers may not support it.

**Technical implication:** Do not rely on one browser feature as the only way to present essential information. Provide a fallback experience and respect reduced-motion preferences.

Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline

### Webflow — Scrollytelling guide
The guide describes scroll-based storytelling patterns, including pinned text and scene changes used to explain processes in sequence.

**Design implication:** A pinned scene can keep the visual anchor stable while text and diagrams change step by step. Use this selectively for the product's public story and selected explanatory lessons.

Source: https://webflow.com/blog/scrollytelling-guide

### Scrollytelling examples collection
A collection of examples describes patterns such as pinned scenes, 3D camera movement, and scroll-controlled visual sequences.

**Design implication:** Study pacing and clarity, not just visual spectacle. The user should always understand what the current scene explains and how much of the sequence remains.

Source: https://save.design/elements/scrollytelling

## 4. Initial competitive pattern map

| Platform / reference | Observed strength | Product question for MARKETVERSE |
|---|---|---|
| Khan Academy | Structured learning units and practice | How can each concept become explorable? |
| Coursera | Course pathways and guided projects | How can learning and application feel continuous? |
| Scrollytelling editorial experiences | Sequential, immersive explanation | How can scroll explain a system instead of merely decorating a homepage? |

This is a pattern review, not a full feature-by-feature competitor comparison.

## 5. Key hypotheses to validate

1. Learners understand a concept more deeply when an explanation is followed by a visual model and a scenario.
2. Beginner and advanced users can share one information architecture if depth is progressively disclosed.
3. A cinematic landing page can create a memorable first impression without harming usability when the learning workspace is kept calm.
4. An AI tutor is more useful when attached to a specific lesson or model than when presented as an unrestricted general chatbot.
5. A compact, complete first pathway will create more meaningful validation than a large but shallow course catalogue.

## 6. Research still required

- Interview beginner and advanced learners separately.
- Test whether the proposed product proposition is understood after viewing the landing story.
- Compare three visual directions in Figma.
- Test a first scenario lab for comprehension, not just engagement.
- Validate the first launch language and regional curriculum.
- Review licensing and provenance for all educational content and datasets.
- Conduct a deeper competitor audit before making market-positioning claims.
