# ITI Generative AI deck redesign

## Goal
Redesign the existing presentation as a polished, classroom-ready ITI lecture without rewriting its educational content.

## Work
- Keep the existing slide order, wording, examples, technical terms, and Arabic speaker notes intact.
- Give each existing slide a purpose-specific composition, varying between editorial covers, timelines, comparison views, prompt demonstrations, process diagrams, visual frameworks, and restrained transition slides.
- Refine typography, spacing, contrast, surfaces, and slide chrome around ITI red, white, charcoal, and neutral gray; retain the official logo and existing ITI pattern unchanged.
- Preserve slide navigation, keyboard controls, fullscreen, notes, counter, swipe, and print/PDF behavior.
- Verify the visual result across representative slides and viewport sizes, confirm all existing interactions remain available, and check the build and tests.

## Content constraint
The current project contains all 40 requested slide records. Preserve every slide and do not invent, remove, or rewrite educational content.

## Technical approach
Use the existing `SlideLayout`, slide data, and shared design tokens. Add reusable visual primitives only where they help express distinct slide purposes; keep the scaling and 16:9 canvas intact.
