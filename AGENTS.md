# AGENTS.md — Engineering & Agent Operational Guide (`idan-david-aviv-personal-site`)

> **Canonical Specification:** [`RUTH.md`](./RUTH.md) *(Root-exclusive per `ROOT_EXCLUSIVE_XOR`)*  
> **Workspace State:** [`MAKOM.md`](./MAKOM.md)  
> **Sovereignty Mode:** `GRADED_DUAL_SYNC`  
> **Primary Branch:** `dev` *(PR-gated promotion to `master` -> Firebase Hosting)*

---

## 1. Project Purpose & Scope

`idan-david-aviv-personal-site` is the official personal website, public showcase, and technical advisory portal for **Idan David Aviv** (`https://idan-david-aviv.web.app`).

- **Stack:** Vite, React 18, TypeScript, Tailwind CSS, Vitest, Playwright.
- **Core Capabilities Showcased:** Business AI Brain (`/ai-brain`), Autonomous Multi-Agent Networks, Core Infrastructure & Reliability, and Strategic Technical Advisory.
- **AI-Readable Artifacts:** Synchronized `llms.txt`, `llms-full.txt`, and `about.md` generated during build (`scripts/generate-ai-artifacts.ts`, `scripts/prerender.ts`, `scripts/ai-audit.ts`).

---

## 2. Language & Presentation Standard (`RUTH.md §1.3`)

- **Public-Facing Engineering & Commercial Language:** All public-facing outputs (website UI copy, `llms.txt`/`about.md`, client-facing interfaces, and public PR descriptions) must use clear, precise engineering and business terminology. Internal/esoteric concepts may reside in private repository context files (`.ruth/`, `.agent/skills/`) for internal alignment, and must never be exposed externally without explicit approval from Idan.
- **Hebrew RTL Ergonomics:** Maintain accurate RTL layout, responsive behavior across viewports without horizontal overflow, zero console errors, and zero FOUC on initial load.

---

## 3. Sovereignty & Sync Boundary (`GRADED_DUAL_SYNC`)

This repository operates in **`GRADED_DUAL_SYNC`** mode with a strict Privacy Wall separating source control from local runtime state:

1. **Git / GitHub Perimeter (Application Source):**
   - Tracks `src/`, `public/`, `scripts/`, `tests/`, `RUTH.md`, `AGENTS.md`, `MAKOM.md`, and build/test configuration.
   - **Branch Discipline:** Work strictly on `dev`. Never push directly to `master`, never run `git push --force` or `git reset --hard`, and verify `npm run prepush` passes before proposing merges.
2. **RuthHub CAS Perimeter (`.ruth/` Context):**
   - Managed via `.ruthignore` allowlist (`*`, `!.ruth/`, `!.ruth/**`) combined with full Privacy Wall exclusions (`.ruth/station.json`, `.ruth/local.md`, `vault.enc`, `.ruth/vault.enc`, `.ruth/blobs/`, `.ruth/internals/`, `.ruth/mailboxes/`, `.ruth/logs/`, `.ruth/telemetry/`, `.ruth/cas/`, `.ruth/base-manifest.json`, `.ruth/last_trace.json`, `.ruth/active_mrna.json`, `.env*`, build artifacts, and binary/media extensions).
   - **Git Exclusion:** `.gitignore` strictly excludes `.ruth/`, `.ruthignore`, `.ruth/local.md`, `.ruth/vault.enc`, and `vault.enc` (`git ls-files .ruth/` must remain 0 files).

---

## 4. Build & Verification Commands

```bash
npm run lint        # ESLint check
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run test        # Vitest unit/component suite
npm run build       # TypeScript + AI artifacts + Vite build + prerender + AI audit
npm run prepush     # Full pre-PR gate: lint + typecheck + test
npm run test:e2e    # Playwright end-to-end suite
```

RuthHub diagnostics (read-only):

```bash
ruth status --json
ruth doctor --json
```
