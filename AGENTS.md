# Repo Contract

This repository uses the installed `kamiflow-core` client-repo workflow.
Treat this file as the repo-level operating contract for agent work in `D:\Tools\design-tokens-management`.

## Ownership

- `AGENTS.md`
  - repo rules, operating behavior, and workflow boundaries
- `.local/project.md`
  - curated human-facing project memory
- `.local/plans/*.md`
  - active task execution state
- `.local/plans/done/**/*.md`
  - archived PASS plans

Read `AGENTS.md` first, then `.local/project.md`, then the active plan.

## Source Of Truth

Use these in order for workflow behavior in this repo:

1. `AGENTS.md`
2. `.local/project.md`
3. `.local/plans/*.md`
4. `.agents/skills/kamiflow-core/SKILL.md`
5. `.agents/skills/kamiflow-core/references/*.md`

Do not route new work through legacy `.agent`, `.kamiflow`, or `.memory` task artifacts.

## Command Boundary

- Install or refresh the workflow runtime:
  - `npx --package @kamishino/kamiflow-core kamiflow-core install --project .`
- Recover the project brief or active plan:
  - `node .agents/skills/kamiflow-core/scripts/ensure-plan.mjs --project .`
- Inspect the next suggested slice:
  - `node .agents/skills/kamiflow-core/scripts/next-plan.mjs --project . --format text`
- Check build readiness:
  - `node .agents/skills/kamiflow-core/scripts/ready-check.mjs --project .`
- Check closeout status:
  - `node .agents/skills/kamiflow-core/scripts/check-closeout.mjs --project .`
- Check closeout and archive on PASS:
  - `node .agents/skills/kamiflow-core/scripts/check-closeout.mjs --project . --archive-if-pass`
- Inspect finish guidance:
  - `node .agents/skills/kamiflow-core/scripts/finish-status.mjs --project .`
- Use release closeout only if SemVer workflow is explicitly enabled later:
  - `node .agents/skills/kamiflow-core/scripts/version-closeout.mjs --project .`

## Release Policy

- SemVer Workflow: disabled
- Version Files: package.json, package-lock.json
- Pre-1.0 Policy: strict
- Release History: separate-release-commit-and-tag

Leave SemVer workflow disabled unless this repo intentionally opts into release-only closeout.

## Route Model

Use one route per response:

- `fast path`
  - status, diff, summary, `commit please`, `release please`, `finish please`, `open plan view`
- `start`
  - bounded but still unclear direction, scope, or success shape
- `research`
  - missing facts, comparisons, or root-cause analysis
- `plan`
  - decision-complete implementation planning with tasks and validation
- `build`
  - execute one approved slice
- `fix`
  - repair a concrete issue or regression
- `check`
  - validate behavior and decide PASS or BLOCK

Use the lightest safe lane. Keep explicit operational asks on the fast path even if an active plan exists.

## Working Rules

- Keep claims evidence-backed.
- Keep long-lived product direction in `.local/project.md`, not in `AGENTS.md`.
- Keep plans tied to `.local/project.md` with a short `Project Fit` section.
- Update `.local/project.md` only when priorities, guardrails, open questions, or durable decisions changed.
- Reuse the active plan unless scope is intentionally split.
- Before `build` or `fix`, the active plan must already be decision-complete.
- Treat a failing `ready-check.mjs` result as a hard stop for implementation in that response.
- Do not reintroduce legacy bootstrap commands or task-ID artifact requirements.

## Project Conventions

- Use feature-oriented structure under `src/`.
- Keep token references path-stable and deterministic across global, client, and project layers.
- Preserve backup and restore protections for global token operations.
- Prefer explicit validation and guardrails over implicit behavior.
- Keep API error payloads structured as JSON with `error` and `code`.
- Treat token build, sync, and export behavior as safety-sensitive workflow surfaces.

## Safety

- Never run destructive git commands unless explicitly requested.
- Never revert unrelated user changes.
- Never auto-commit because a workflow says to do so.
- Only commit when the user explicitly requests a commit.
- Do not rewrite `.local/project.md` or active plans wholesale when a targeted edit is sufficient.
- Keep file I/O path safety checks intact.

## Maintenance

- If the `kamiflow-core` skill is missing or damaged, reinstall it instead of recreating a custom workflow layer.
- If the repo later opts into SemVer closeout, update this file and the active plan contract together.
