# Playbook: Release & Live Verification (`dev` ➔ `master` ➔ Firebase Hosting)

> **Scope:** `idan-david-aviv-personal-site`  
> **Governing Skills:** `git_branch_governance`, `ai_visibility_engine`

## 1. Pre-Flight Local Gate (On `dev`)
1. Confirm branch is `dev` (`git branch --show-current`).
2. Confirm Privacy Wall integrity: `git ls-files .ruth/` returns `0` files.
3. Run the full local gate:
   ```bash
   npm run prepush
   ```
   *(Runs `lint`, `typecheck`, `test`, and `build` including `generate-ai-artifacts`, `prerender`, and `ai-audit`.)*
4. Commit and push to `origin/dev`:
   ```bash
   git add <relative_paths>
   git commit -m "[feat|fix|chore] <summary>"
   git push origin dev
   ```

## 2. PR & Production Promotion (`dev` ➔ `master`)
1. Open a Pull Request from `dev` to `master` (never push directly to `master`).
2. Wait for all GitHub Actions CI checks to pass (`quality`, `test-component`, `test-unit`, `e2e-tests`, `build`).
3. Perform **Squash Merge** into `master` (triggers automatic Firebase Hosting deployment).
4. Realign local branches:
   ```bash
   git checkout master && git pull origin master
   git checkout dev && git merge master && git push origin dev
   ```

## 3. Live Production Verification (`https://idan-david-aviv.web.app`)
1. Open `https://idan-david-aviv.web.app` and `https://idan-david-aviv.web.app/ai-brain`.
2. Verify:
   - Zero console errors and zero horizontal overflow (desktop & mobile).
   - Zero-FOUC on initial load (prerendered semantic container remains `sr-only`).
   - RTL layout renders cleanly on `/ai-brain` and Hebrew views.
3. Verify AI twin endpoints return clean, up-to-date Markdown:
   - `https://idan-david-aviv.web.app/llms.txt`
   - `https://idan-david-aviv.web.app/llms-full.txt`
   - `https://idan-david-aviv.web.app/ai-brain.md`
   - `https://idan-david-aviv.web.app/about.md`
