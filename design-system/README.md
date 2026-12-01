# MARKETVERSE Design System

**Version:** 0.1  
**Status:** Exploratory foundation  
**Direction:** The Living System

This folder contains the web token layer for the MARKETVERSE concept prototype. It is intentionally small and maps to the initial local variables created in the Figma file.

## Source of truth

- Figma exploration: https://www.figma.com/design/87zVnmkO4KiEL4jAlk8u4m
- Web tokens: [tokens.css](tokens.css)
- Visual direction: [docs/03-visual-direction.md](../docs/03-visual-direction.md)

## Color mapping

| CSS custom property | Figma collection / variable | Value |
|---|---|---|
| `--mv-bg` | MV / Color / background/base | `#080B12` |
| `--mv-surface` | MV / Color / surface/elevated | `#111827` |
| `--mv-surface-soft` | MV / Color / surface/soft | `#182234` |
| `--mv-text` | MV / Color / text/primary | `#F3F6FA` |
| `--mv-muted` | MV / Color / text/secondary | `#A7B3C4` |
| `--mv-cyan` | MV / Color / accent/cyan | `#75E6F5` |
| `--mv-lime` | MV / Color / accent/lime | `#C7F36B` |
| `--mv-violet` | MV / Color / accent/violet | `#A99BFF` |

## Spacing and shape

The initial Figma spacing collection contains 8px, 16px, and 24px spacing values plus 16px and 28px radius values. The web token file extends those into a small spacing ramp for layout composition. Any new shared values should be reviewed in both places rather than silently diverging.

## Typography

- Display: Space Grotesk, with a system fallback.
- Interface and body: Inter, with a system fallback.
- Technical labels: Geist Mono, with a monospace fallback.

The CSS token file contains the type ramp used by the browser prototype. The complete reusable Figma text-style library remains a pending design-system task because the connected Figma Starter call allowance is currently exhausted.

## Motion principles

- Native scroll stays in control.
- Motion reveals relationships and state changes; it is not decoration on every control.
- Use transforms and opacity for scene transitions where possible.
- Honor `prefers-reduced-motion`.
- Essential copy and data must remain understandable without motion.
- Do not require WebGL for the core experience.

## Usage

The prototype links [tokens.css](tokens.css) directly from its HTML entry point. No package manager, external runtime, or remote font download is required.
