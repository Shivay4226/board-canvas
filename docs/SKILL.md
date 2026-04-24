---
name: design-system-tldraw-very-good-free-whiteboard
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# tldraw • very good free whiteboard

## Mission
Deliver implementation-ready design-system guidance for tldraw • very good free whiteboard that can be applied consistently across dashboard web app interfaces.

## Brand
- Product/brand: tldraw • very good free whiteboard
- URL: https://www.tldraw.com/
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Inter`, `font.family.stack=Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Open Sans, Helvetica Neue, sans-serif`, `font.size.base=12px`, `font.weight.base=500`, `font.lineHeight.base=19.2px`
- Typography scale: `font.size.xs=12px`, `font.size.sm=24px`
- Color palette: `color.text.primary=#2e2e2e`, `color.surface.base=#000000`, `color.text.tertiary=#0c0d0e`, `color.border.muted=#f9fafb`, `color.surface.muted=#edf0f2`, `color.surface.raised=#fcfcfc`, `color.surface.strong=#101011`
- Spacing scale: `space.1=1px`, `space.2=2px`, `space.3=4px`, `space.4=8px`, `space.5=10px`, `space.6=12px`, `space.7=16px`, `space.8=64px`
- Radius/shadow/motion tokens: `radius.xs=9px`, `radius.sm=11px`, `radius.md=999px` | `shadow.1=rgb(46, 46, 46) 0px 0px 0px 2px inset`, `shadow.2=rgba(0, 0, 0, 0.16) 0px 0px 2px 0px, rgba(0, 0, 0, 0.24) 0px 2px 3px 0px, rgba(0, 0, 0, 0.1) 0px 2px 6px 0px, rgb(255, 255, 255) 0px 0px 0px 1px inset`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
