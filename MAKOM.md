# MAKOM.md — Present Workspace State (`idan-david-aviv-personal-site`)

> **Repository:** `idan-david-aviv-personal-site` (`INTERFACE / DIGITAL_HOME`)  
> **Sovereignty Mode:** `GRADED_DUAL_SYNC`  
> **Target Organization:** `virgo` *(awaiting Phase 3B cloud registration)*

---

## Current Operational State

- **Privacy Wall Hardening (PLAN-070 Bite 2 — Phase 3A):** Completed locally.
  - `.gitignore` enforces exclusion of `.ruth/`, `.ruthignore`, `.ruth/local.md`, `.ruth/vault.enc`, and `vault.enc` (`0` tracked files under `.ruth/`).
  - `.ruthignore` enforces root wildcard exclusion (`*`) with `.ruth/**` allowlist and full Privacy Wall runtime/secret/binary exclusions.
  - `.ruth/station.json` normalized to `GRADED_DUAL_SYNC`, `targetOrgSlug: "virgo"`, and live Supabase Edge endpoints (`https://dbfgvkuyzqmvjkaleewj.supabase.co/functions/v1`).
  - `AGENTS.md` and `MAKOM.md` established in clean engineering terminology per [`RUTH.md`](./RUTH.md) §1.3.

## Next Gate

- **Phase 3B (Cloud Registration):** Register `idan-david-aviv-personal-site` under the `virgo` organization in RuthHub, bind `repoId` in `.ruth/station.json`, and run initial verified sync.
