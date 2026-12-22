# Playbook: Synced Content & Copy Update

> **Scope:** `idan-david-aviv-personal-site`  
> **Governing Skills:** `business_ai_brain_manifesto`, `ai_visibility_engine`, `audio_narrative_engine`, `manifesto_router`

## When to Use
Use this checklist whenever updating public-facing copy, service offerings, bio/authority anchors, or CTAs on the site to guarantee **zero drift** between the React UI, AI Markdown twins, and spoken audio.

## 1. Public Language Gate (`RUTH.md §1.3`)
- Verify all public-facing copy uses clear, grounded engineering and business language.
- Do not expose internal/private terminology externally without explicit approval from Idan.

## 2. Synchronized Surfaces
1. **React UI Components:**
   - Homepage / Hero / About / Contact (`src/pages/Home.tsx`, `src/components/sections/*`)
   - Business AI Brain (`src/pages/AIBrainPage.tsx`)
2. **AI Machine-Readable Twins:**
   - Update corresponding narrative/offerings in `scripts/generate-ai-artifacts.ts`.
   - Run `npm run ai:generate` and `npm run ai:audit`.
3. **Spoken Audio Narrative (If `About` Bio Changed):**
   - Update the `text` constant in `.agent/skills/audio_narrative_engine/scripts/generate-audio.cjs` (preserving `\n\n` paragraph delimiters).
   - Run `npm run audio:generate` to regenerate `public/assets/audio/about.mp3` and `about.json`.
   - Update the JSX fallback text in `src/components/sections/About.tsx`.

## 3. Verification
- Run `npm run prepush` to verify linting, types, unit/component tests, build, prerender, and AI audit all pass 100%.
