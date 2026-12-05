---
goal: "Migrate the npm release path from a long-lived NPM_TOKEN secret to npm Trusted Publishing (OIDC), make the npm >= 11.5.1 / Node >= 22.14.0 toolchain floor explicit and enforced, and align README, CONTRIBUTING and CHANGELOG with the new auth model."
version: 1
date_created: 2026-12-05
status: Planned
tags: [upgrade, ci, github-actions, npm, trusted-publishing, oidc, provenance, release, security]
---

# Upgrade — npm Trusted Publishing (OIDC) for `npm-publish.yml` (v1)

## Introduction

**Status:** 🟡 Planned

`@abarcenas/ai-workflow-template` currently publishes with a long-lived repository secret
(`NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}`, `.github/workflows/npm-publish.yml:103-106`).
The secret is the last long-lived credential in the release path. npm Trusted Publishing
replaces it with an OIDC exchange that GitHub Actions mints per run, and npm auto-generates
provenance for public repositories under that path.

The trusted publisher is **already configured** on npmjs.com (organization/user `abarcenas29`,
repository `ai-workflow-template`, workflow filename `npm-publish.yml`, GitHub Actions) and is
set to allow **direct `npm publish`** in addition to the always-allowed `npm stage publish`.
This plan makes the repository match that configuration. It lands as a PR; nothing is merged
and nothing is published by the pipeline.

### Verified preconditions (evidence collected before planning)

| # | Claim | Evidence |
|---|---|---|
| V1 | Trusted publishing requires **npm CLI ≥ 11.5.1** and **Node ≥ 22.14.0** | `docs.npmjs.com/trusted-publishers`: "Trusted publishing requires npm CLI version 11.5.1 or later and Node version 22.14.0 or higher." |
| V2 | **Node 22 does *not* ship an npm new enough.** Pinning the job to Node 22 alone will fail at publish even after the secret is removed | `nodejs.org/dist/index.json`: latest `v22.23.5` ships `npm 10.9.9`; `v22.14.0` ships `npm 10.9.2`. Both < 11.5.1. Latest `v24.23.0` ships `npm 11.21.3`. |
| V3 | npm uses OIDC **before** falling back to token auth, so a stale/placeholder token cannot shadow it | npm docs: "The npm CLI automatically detects OIDC environments and uses them for authentication before falling back to traditional tokens." |
| V4 | Provenance is **automatic** under trusted publishing from a public repo + public package; `--provenance` is not needed | npm docs, "Automatic provenance generation": "This happens by default—you don't need to add the `--provenance` flag." |
| V5 | npm's own GitHub example keeps `setup-node` `registry-url` and passes **no** token env, then runs plain `npm publish` | Same page, "GitHub Actions configuration" example. |
| V6 | `actions/setup-node` (v4 **and** v6) with `registry-url` writes `.npmrc` with `_authToken=${NODE_AUTH_TOKEN}` and exports a dummy `NODE_AUTH_TOKEN=XXXXX-XXXXX-XXXXX-XXXXX` when the env var is absent | `actions/setup-node` `src/authutil.ts` at tags `v4` and `v6` (fetched this session). v4 additionally writes `always-auth=true`. |
| V7 | The dummy token is harmless: public registry reads succeed with a bogus token, and npm 11 only *warns* about `always-auth` | Local npm 11.12.1: `npm view @abarcenas/ai-workflow-template versions` returned data with a bogus `_authToken` in `.npmrc`; the only output for `always-auth=true` was `npm warn Unknown user config "always-auth"`. |
| V8 | A new trusted publisher must complete its first successful publish **within 2 days** or it expires | npm docs, "Trusted publisher configuration expiry". |
| V9 | Existing trusted-publisher connections **cannot be edited** — a change means delete + recreate | npm docs, "Managing trusted publisher configurations". |
| V10 | Provenance requires a **public** repository; `package.json.repository.url` must exactly match the GitHub repo | npm docs, "Automatic provenance generation" conditions and "Troubleshooting". `package.json:27-30` is `abarcenas29/ai-workflow-template`; the repo is public (provenance was produced for 2.0.0). |
| V11 | No unit test references either workflow file | `docs/research-shipping-workflows-to-consumers.md` F20: `grep` over `scripts/**/*.test.js` → no matches. Re-verified this session: the only `npm-publish.yml` hits in tests/docs are prose. |

**V2 is the load-bearing finding.** The briefing assumed Node `'22'` (latest 22.x) satisfies
the floor. It satisfies the *Node* floor but not the *npm* floor, so the plan must add an npm
upgrade step — removing `NPM_TOKEN` alone would turn a working release into an `ENEEDAUTH`
failure on the first merge.

### Scope

In scope: `npm-publish.yml`, `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and a verification
pass. Out of scope: the release trigger model, `pr-test.yml`, `package.json` metadata,
`setup-node`/`checkout` major versions, and every dated research/spike document.

### Design decisions (pinned — do not re-litigate during implementation)

| ID | Decision | Rationale |
|---|---|---|
| D1 | Keep `node-version: '22'`; install `npm@^11.5.1` globally immediately before the duplicate-version guard, then assert both floors | Keeps the publish job's runtime identical to `pr-test.yml` and to `engines.node: ">=22"`. Only the CLI changes, and only for the last two steps. Node 24 was the alternative (ALT-1). |
| D2 | The floor is enforced by a **runtime assertion step**, not by pinning `node-version: '22.14'` | An assertion fails loudly with an actionable message if a runner image or a later edit regresses the toolchain; pinning the minimum patch would freeze out 22.x security patches. |
| D3 | Keep `registry-url: 'https://registry.npmjs.org'` | It is in npm's own example (V5); it pins the registry and keeps every npm invocation on one `NPM_CONFIG_USERCONFIG`. The generated placeholder token is inert (V3, V6, V7). |
| D4 | Change the publish command to plain **`npm publish`** (drop `--provenance` and `--access public`) | `package.json:45-48` already carries `publishConfig { access: "public", provenance: true }` and provenance is automatic (V4). One source of truth; matches npm's example (V5). `publishConfig.provenance: true` also preserves the documented "local publish is impossible" property. |
| D5 | Remove the `env:` block from the publish step entirely | The secret is the thing being retired. With OIDC the step needs no env at all (V3, V5). |
| D6 | `pr-test.yml` is **not** changed | It tests the declared engine floor (Node 22), which is unrelated to the publish toolchain. Its two `node-version: '22'` pins stay. |
| D7 | `package.json` is **not** changed | `engines.node: ">=22"` is the *consumer runtime* floor; npm ≥ 11.5.1 is a *publisher* requirement and belongs in the workflow. Raising `engines` would warn consumers who run the CLI on 22.0–22.13 for no benefit. |
| D8 | Keep `actions/setup-node@v4` | v6 writes the same placeholder `.npmrc` (V6) and, from v5 onward, enables package-manager caching by default — npm's docs say never cache in release builds. Staying on v4 keeps publishing uncached with no extra input. |
| D9 | Do **not** edit `docs/spike-npm-publishability.md`, `docs/.orchestrator-log.md`, or `docs/research-*.md` | Point-in-time records. `CONTRIBUTING.md` is the living authority on releasing. |

## Parallel Execution Summary

| Batch | Tasks | Can run in parallel? | Depends on |
|-------|-------|---------------------|------------|
| A | T1 | No (single) | — |
| B | T2, T3, T4 | Yes | A |
| C | T5 | No (single) | B |

Only one source file changes (T1), so the workflow is the sole Batch A task. The three
documentation tasks (T2–T4) describe the implemented mechanics and therefore depend on T1.
T5 verifies the whole set and cannot start until every other task has landed.

## Requirements & Constraints

### Requirements

| ID | Requirement |
|---|---|
| REQ-001 | `npm-publish.yml` authenticates to npm exclusively through OIDC (`permissions.id-token: write`, GitHub-hosted runner). It must not read, reference, or require any repository secret. |
| REQ-002 | The publish job fails **before** `npm publish` with a clear `::error::` if Node < 22.14.0 or npm < 11.5.1. |
| REQ-003 | The "Ensure version is unpublished" guard (`.github/workflows/npm-publish.yml:71-101`) and the "Require main for manual runs" guard (`:44-48`) are preserved verbatim in behaviour. |
| REQ-004 | The trigger model is unchanged: `push: branches: [main]` plus `workflow_dispatch`; no inputs added; `v*` tags still publish nothing. |
| REQ-005 | Each release still carries a provenance attestation, now generated automatically under OIDC (V4). |
| REQ-006 | The `if: github.repository == 'abarcenas29/ai-workflow-template'` job guard stays, so the shipped file remains inert in consumer repositories. |
| REQ-007 | `README.md` and `CONTRIBUTING.md` describe the trusted-publisher setup, state that no secret is required, and contain no instruction to create one. |
| REQ-008 | The docs tell anyone who adapts the workflow for their own package that they must configure **their own** trusted publisher (org/user, repo, workflow filename) and edit the repository guard. |
| REQ-009 | `.github/workflows/` stays in `package.json` `files` (`package.json:56`) and the workflow still ships in the tarball. |
| REQ-010 | `CHANGELOG.md` gains an entry describing the migration, without inventing a release number. |

### Security requirements

| ID | Requirement |
|---|---|
| SEC-001 | No long-lived publish credential remains in the workflow, the repo, or the documented flow. |
| SEC-002 | Permissions stay least-privilege: `contents: read` + `id-token: write` only. No `packages: write`, no `contents: write`. |
| SEC-003 | Docs recommend hardening the npm package after the first successful OIDC publish: Settings → Publishing access → "Require two-factor authentication and disallow tokens", then revoke old automation tokens (npm's migration tip). |
| SEC-004 | The publish step remains unreachable on `pull_request` and on any non-`main` dispatch ref. |
| SEC-005 | Docs record that enabling "disallow tokens" **removes** the emergency local-publish escape hatch, so the trade-off is explicit. |

### Constraints

| ID | Constraint |
|---|---|
| CON-001 | Node 22 ships npm 10.9.x (V2); the workflow must upgrade the npm CLI or the publish will fail. |
| CON-002 | Trusted publishing works only on GitHub-hosted runners (self-hosted unsupported). `runs-on: ubuntu-24.04` stays. |
| CON-003 | The workflow filename on npmjs.com must be exactly `npm-publish.yml` (case-sensitive, `.yml`). This plan does not rename the file. |
| CON-004 | `publishConfig.access`/`publishConfig.provenance` (`package.json:45-48`) are the single source of truth for publish flags (D4). |
| CON-005 | The first publish after this lands validates the trusted-publisher config; if more than ~2 days elapsed since it was created, it may already be expired and need recreation (V8, V9). This is a post-merge operational risk, not something CI can pre-check. |
| CON-006 | No live publish happens during this pipeline. The publish job does not run on `pull_request`, so its changes are first exercised after merge. |
| CON-007 | Do not add `cache: 'npm'` or equivalent to the publish job (npm docs: never cache in release builds). |
| CON-008 | `npm@^11.5.1` is the upgrade target — not `npm@latest`. npm 12 changes behaviour (for example `npm view --json` now returns an array) that this workflow does not need. |

## Implementation Steps

### Phase 1 — Publish workflow (Batch A — single task)

| Task ID | Description | File(s) | Batch | Dependencies | Completed |
|---------|-------------|---------|-------|--------------|-----------|
| T1 | Migrate `npm-publish.yml` to OIDC, enforce the toolchain floor, and make the publish command inherit `publishConfig`. Details below. | `.github/workflows/npm-publish.yml` | A | — | |

**T1 — exact changes**

1. **Header comment (lines 1–10).** Keep the trigger/version/bump/safety bullets. Add one
   bullet: auth is npm Trusted Publishing (OIDC) with no repository secret; the job requires
   npm ≥ 11.5.1 and Node ≥ 22.14.0, installs `npm@^11.5.1` and asserts both before publishing;
   provenance is generated automatically because the repo and package are public. Name the
   external dependency explicitly (trusted publisher on npmjs.com for `abarcenas29/ai-workflow-template`,
   workflow `npm-publish.yml`).
2. **`permissions` (lines 20–22).** Unchanged. Add a comment that `id-token: write` is the
   entire credential and `contents: read` is all the checkout needs.
3. **`concurrency` (lines 24–29), job guard (line 35), `runs-on` (line 36), `timeout-minutes`
   (line 37).** Unchanged.
4. **"Require main for manual runs" comment (lines 41–43).** Replace the phrase
   "with the real NPM_TOKEN and a provenance attestation" with "with the real publish
   credentials (OIDC) and a provenance attestation". The step body (lines 44–48) is unchanged.
5. **`actions/setup-node` (lines 50–53).** Keep `node-version: '22'` and
   `registry-url: 'https://registry.npmjs.org'`. Add a comment: Node 22 is the `engines` floor
   and matches `pr-test.yml`; the bundled npm is 10.9.x, so the CLI is upgraded below; do not
   add a package-manager cache in a release build.
6. **New step, after "Run Playwright tests" (after line 69) and before "Ensure version is
   unpublished":** name it "Install npm CLI for trusted publishing"; body
   `npm install -g npm@^11.5.1`; comment that trusted publishing needs npm ≥ 11.5.1 while Node
   22 ships 10.9.x (CON-001, CON-008).
7. **New step, immediately after it:** name it "Verify trusted-publishing toolchain". A
   `node -e` one-liner that reads `process.versions.node` and the output of `npm --version`,
   compares both against 22.14.0 and 11.5.1 respectively, prints a one-line success message on
   pass, and on failure prints `::error::` naming the minimum and the version found, then exits
   1. Must use a real semver comparison, not string equality (REQ-002).
8. **"Ensure version is unpublished" (lines 71–101).** Unchanged. It reads the registry
   unauthenticated; public reads succeed with setup-node's placeholder token (V7).
9. **"Publish to npm" (lines 103–106).** Command becomes `npm publish` with **no** `env:`
   block. Add a comment: authentication is OIDC; `access` and `provenance` come from
   `package.json` `publishConfig`; provenance is automatic on a public repo, so `--provenance`
   and `--access public` were removed to keep one source of truth (D4, D5).
10. **Nothing else changes** — no new jobs, no inputs, no step reordering beyond the two
    insertions.

**T1 — done when**

- `grep -nE 'NPM_TOKEN|NODE_AUTH_TOKEN|secrets\.' .github/workflows/npm-publish.yml` → **zero** matches.
- The publish step has no `env:` key; its `run:` is exactly `npm publish`.
- `id-token: write`, `contents: read`, the repository guard, the dispatch guard, the duplicate
  guard, `concurrency` and `timeout-minutes` are all still present.
- The file parses as YAML (TEST-001) and the step list reads:
  checkout → require-main → setup-node → install → unit tests → Playwright install →
  Playwright tests → install npm CLI → verify toolchain → unpublished guard → publish.
- Annotated with comments that explain *why* (no secret, npm floor, no caching) rather than
  restating *what*.

### Phase 2 — Documentation (Batch B — parallel, depends on A)

| Task ID | Description | File(s) | Batch | Dependencies | Completed |
|---------|-------------|---------|-------|--------------|-----------|
| T2 | Replace the `NPM_TOKEN` secret instructions in "Publish Flow" with trusted-publisher setup and a consumer note. | `README.md` (348–371) | B | T1 | |
| T3 | Rewrite "Releasing" in `CONTRIBUTING.md` for OIDC: no secret, toolchain floor, first-publish validation window, token hardening/revocation, stage-vs-direct, revised escape hatch. | `CONTRIBUTING.md` (15–65) | B | T1 | |
| T4 | Add an `## Unreleased` entry describing the migration. | `CHANGELOG.md` (after line 1) | B | T1 | |

**T2 — README "Publish Flow"**

- Keep lines 348–363 unchanged (merge publishes, retry by dispatch, tags publish nothing).
- Replace the `NPM_TOKEN` block (lines 365–369) with a "Trusted publishing (OIDC)" subsection:
  - No repository secret is required and none is read. Do not add one.
  - One-time setup: npmjs.com → the package → **Settings → Trusted Publisher → GitHub Actions**;
    Organization or user `abarcenas29`; Repository `ai-workflow-template`; Workflow filename
    `npm-publish.yml` (filename only, including `.yml`); Environment name blank; **Allowed
    actions** must include `npm publish` (direct) — `npm stage publish` is always on.
  - The first publish after configuring must succeed **within 2 days** or the configuration
    expires and must be deleted and recreated.
  - Provenance is automatic (public repo, public package) — no flag, nothing to configure.
  - Toolchain: publishing needs Node ≥ 22.14.0 and npm ≥ 11.5.1; the workflow installs
    `npm@^11.5.1` on Node 22 and hard-fails if either floor is missed.
  - After the first successful OIDC publish: Settings → **Publishing access** → "Require
    two-factor authentication and disallow tokens", then revoke old automation tokens. Note
    that this disables token-based local publishing.
  - **Consumers:** if you adapt the workflow for your own package, you must (a) configure your
    own trusted publisher with your org/user, repo and workflow filename, and (b) change the
    `github.repository` guard. Nothing is published by the shipped file as-is.
  - Link to `https://docs.npmjs.com/trusted-publishers`.
- Keep the closing note that workflow files are excluded from consumer sync (line 371).

**T3 — CONTRIBUTING "Releasing"**

Rewrite paragraphs at lines 17–58 (keep the `SKIP_BUMP` example and the `npm deprecate`
paragraph at 60–65). Required content:

- Trigger and version source unchanged; provenance is still attached, now generated
  automatically by trusted publishing rather than by a CLI flag.
- Authentication is OIDC: `id-token: write` + a GitHub-hosted runner. There is no
  `NPM_TOKEN`; the previous secret is retired and no longer read.
- Toolchain floor sentence: npm ≥ 11.5.1 and Node ≥ 22.14.0; the workflow installs
  `npm@^11.5.1` on Node 22 and asserts both before the guard.
- Retry text (lines 31–33): replace "expired token" with e.g. "transient registry error" —
  a token can no longer expire, and a stale one is not used.
- First-publish validation: the trusted-publisher config must succeed within 2 days; if it
  expired, delete and recreate it (connections cannot be edited in place). All fields are
  case-sensitive, including the `.yml` extension.
- The "local `npm publish` is intentionally impossible" paragraph (46–48) stays, with its
  reason split into two: `publishConfig.provenance: true` requires an OIDC/Sigstore identity,
  and there is no stored credential.
- Emergency escape hatch (50–54): `npm publish --no-provenance --access public` still works,
  but only while a granular token with 2FA bypass exists **and** token publishing is still
  allowed. Once "disallow tokens" is enabled (SEC-003) the hatch is not available; that is a
  deliberate trade-off, and the recovery path is to re-enable token publishing temporarily.
- Hardening checklist: after the first successful OIDC publish, require 2FA + disallow tokens,
  then revoke old tokens. Note that this should happen only once a rollback to token auth is no
  longer wanted.
- Stage vs direct: this package publishes directly (`npm publish`). Staged publishing
  (`npm stage publish` + maintainer approval) is the stricter alternative; choosing it means
  changing the publish command and using the approve flow. Not adopted here (user decision).
- Mention that manual dispatch must target `main` and must invoke `npm-publish.yml` **directly**
  — dispatching it through a wrapper workflow would validate the wrapper's filename against the
  trusted-publisher config and fail auth.

**T4 — CHANGELOG**

Insert `## Unreleased` directly under `# Changelog` with a `### Changed` list:

- Publishing migrated to npm Trusted Publishing (OIDC); `NPM_TOKEN`/`NODE_AUTH_TOKEN` removed
  from `.github/workflows/npm-publish.yml` and from the setup docs.
- Publish job now installs `npm@^11.5.1` on Node 22 and hard-fails if Node < 22.14.0 or
  npm < 11.5.1.
- `npm publish` is published plain; `access` and `provenance` come from `publishConfig` and
  provenance is generated automatically.
- Consumers who adapt the shipped workflow must configure their own trusted publisher.

Do not invent a version number (Husky bumps on commit) and do not backfill the stale history
above it.

### Phase 3 — Verification (Batch C — single task)

| Task ID | Description | File(s) | Batch | Dependencies | Completed |
|---------|-------------|---------|-------|--------------|-----------|
| T5 | Run the evidence set in `## Testing` and record each command's output in the PR description. Fail the task on any unexpected result. | — (read-only checks) | C | T2, T3, T4 | |

## Alternatives

| ID | Alternative | Verdict | Rationale |
|---|---|---|---|
| ALT-1 | Move the publish job to `node-version: '24'` (latest 24.x ships npm 11.21.3) instead of upgrading npm on 22 | Rejected | Works, but it changes the runtime that runs the release gate away from the runtime `pr-test.yml` and `engines.node` declare. A failure would only surface after merge (CON-006). D1 keeps blast radius to the npm CLI. |
| ALT-2 | Keep `--provenance` and `--access public` on the command | Rejected | Both duplicate `publishConfig` (`package.json:45-48`) and provenance is automatic (V4). Duplication is drift. |
| ALT-3 | Bump `checkout`/`setup-node` to `@v6` | Deferred | Same placeholder `.npmrc` (V6), and v5+ enables package-manager caching by default, which npm's docs forbid for releases. Separate change, no benefit here. |
| ALT-4 | Pin `node-version: '22.14'` | Rejected | Satisfies the Node floor but freezes out 22.x security patches, and still needs the npm upgrade. The assertion (D2) is strictly stronger. |
| ALT-5 | Keep `NPM_TOKEN` as a fallback during migration | Rejected | OIDC is tried first (V3), so the token would be dead config that only teaches future readers the wrong model. Keeping the *GitHub secret* unused until the first publish proves OIDC is different, and is recommended operationally. |
| ALT-6 | Stage-only publishing (`npm stage publish` + approval) | Rejected by decision | The user configured the trusted publisher for direct `npm publish`. Recorded in CONTRIBUTING so the choice is visible. |
| ALT-7 | Add a pointer in `docs/spike-npm-publishability.md` | Rejected | Dated spike; `CONTRIBUTING.md` is the living document (D9). |
| ALT-8 | Add `cache: 'npm'` to the publish job | Rejected | npm docs: never cache in release builds (CON-007). |

## Dependencies

| ID | Dependency | Owner / location | Notes |
|---|---|---|---|
| DEP-001 | npmjs.com trusted publisher configured for `abarcenas29` / `ai-workflow-template` / `npm-publish.yml` with direct `npm publish` allowed | Already done by the user | If it is ever recreated, CON-003 and CON-005 apply. |
| DEP-002 | `package.json.repository.url` matches the GitHub repo exactly | `package.json:27-30` | Required by npm's troubleshooting section (V10). Verified. |
| DEP-003 | GitHub-hosted runner (`ubuntu-24.04`) | Workflow line 36 | Self-hosted runners are unsupported (CON-002). |
| DEP-004 | Registry reachability for `npm install -g npm@^11.5.1` | npm registry | Public package; runs with setup-node's placeholder token present (harmless, V7). |
| DEP-005 | PR review and merge | Outside this plan | The pipeline opens a PR; merging and the first live publish are the maintainer's action. |
| DEP-006 | The unused `NPM_TOKEN` GitHub secret may be deleted **after** the first successful OIDC publish | GitHub repo settings (manual) | Keeping it until then preserves a rollback path (revert + token publish). Not a code task. |

## Files

| ID | File | Change |
|---|---|---|
| FILE-001 | `.github/workflows/npm-publish.yml` | Remove secret auth; add npm upgrade + toolchain assertion; publish with plain `npm publish`; revise comments. ~106 → ~120 lines. |
| FILE-002 | `README.md` | "Publish Flow" 365–369 replaced by trusted-publishing setup + consumer note. |
| FILE-003 | `CONTRIBUTING.md` | "Releasing" 17–58 rewritten for OIDC, first-publish window, hardening, stage-vs-direct, escape-hatch caveat. |
| FILE-004 | `CHANGELOG.md` | `## Unreleased` entry. |
| FILE-005 | `package.json` | **Not modified** (D7). Referenced only to prove `publishConfig` and `files` are the source of truth. |
| FILE-006 | `.github/workflows/pr-test.yml` | **Not modified** (D6). |

## Testing

All commands run from the repository root. T5 must paste the command + output for TEST-001
through TEST-006 into the PR description.

| ID | Check | Command / method | Pass criterion |
|---|---|---|---|
| TEST-001 | Workflow parses as YAML | `npx --yes js-yaml@4 .github/workflows/npm-publish.yml > /dev/null` | Exit 0, no parse error. (Ruby `YAML.load_file` is an accepted local substitute; `js-yaml` must not be added to `package.json`.) |
| TEST-002 | No secret auth remains in the workflow | `grep -nE 'NPM_TOKEN\|NODE_AUTH_TOKEN\|secrets\.' .github/workflows/npm-publish.yml` | No output. |
| TEST-003 | Docs contain no instruction to create a secret | `grep -nE 'New repository secret\|Name: .*NPM_TOKEN\|secrets\.NPM_TOKEN' README.md CONTRIBUTING.md` | No output. A single mention of the retired secret name as history is allowed. |
| TEST-004 | Guards, trigger, permissions preserved | `grep -nE 'id-token: write\|contents: read\|github\.repository ==\|Require main for manual runs\|Ensure version is unpublished\|cancel-in-progress: false\|workflow_dispatch' .github/workflows/npm-publish.yml` | One hit each; no `workflow_call`; no `inputs:`; no `tags:`. |
| TEST-005 | Publish step is bare | Inspect lines around the publish step (`grep -n -A4 'name: Publish to npm'`) | `run: npm publish`; no `env:`; no `--provenance`; no `--access`. |
| TEST-006 | Unit tests still pass | `npx vitest run` | All tests pass (no test references either workflow — V11 — so this is a regression guard, not a new assertion). |
| TEST-007 | Tarball still ships the workflow | `npm pack --dry-run --json \| grep -c 'github/workflows/npm-publish.yml'` | ≥ 1 (REQ-009); file count unchanged apart from the edited file's size. |
| TEST-008 | Diff is scoped | `git diff --stat` | Exactly the four files in `## Files`; `pr-test.yml` and `package.json` absent. |
| TEST-009 | Docs match implementation | Manual read of T2/T3 text against the final T1 step list | Same npm version, same floors, same flags, same first-publish window. |
| TEST-010 | Post-merge (deferred, not run in this pipeline) | The first `push` run's log | Publish step shows an OIDC exchange and a provenance statement; `NPM_TOKEN` never appears. Failure mode to watch: `ENEEDAUTH` (CON-003/CON-005). |

## Risks & Assumptions

| ID | Risk / Assumption | Impact | Mitigation |
|---|---|---|---|
| RISK-001 | `npm install -g npm@^11.5.1` fails (network, registry outage) | Publish blocked | Fails closed before the registry write; re-dispatch against `main` after the outage. The duplicate guard makes a retry safe. |
| RISK-002 | First OIDC publish returns `ENEEDAUTH` | Release blocked after merge | Check in this order: workflow filename exactly `npm-publish.yml`; repo/org fields; `id-token: write` present; runner is GitHub-hosted; config not older than 2 days. Documented in CONTRIBUTING. |
| RISK-003 | The trusted-publisher config expired because >2 days passed between creation and the first publish | Same as RISK-002, but requires delete + recreate | Stated in README/CONTRIBUTING; nothing in-repo can detect it. |
| RISK-004 | "Disallow tokens" is enabled before the first successful OIDC publish | No fallback if OIDC is misconfigured | SEC-003 and DEP-006 sequence it: prove OIDC first, harden second. |
| RISK-005 | npm 11's `Unknown user config "always-auth"` warning appears in logs | Cosmetic | Accepted; note it is benign (V7). Removing it would require the setup-node v6 bump in ALT-3. |
| RISK-006 | A future maintainer dispatches publish through a wrapper workflow | Validation checks the wrapper's filename → auth failure | CONTRIBUTING states dispatch must target `npm-publish.yml` directly. |
| RISK-007 | npm 12 is pulled accidentally by a later `npm install -g npm@latest` | Behaviour changes (e.g. `npm view --json` shape) | CON-008 pins `^11.5.1`; the assertion only checks the floor, so the comment must name the major. |
| ASSUMPTION-001 | The GitHub repository is public | Provenance would not be generated otherwise (V10) | Verified by the 2.0.0 provenance attestation. If it ever goes private, add `--provenance` back or accept a provenance-less publish. |
| ASSUMPTION-002 | npm 11.x is compatible with `package-lock.json` (lockfile v3) and with Node 22.14+ | Install/publish breakage | npm 11 supports Node `^20.17 \|\| >=22.9`; `npm ci` is unchanged and runs before the upgrade, so only the guard and publish use npm 11. |
| ASSUMPTION-003 | `CHANGELOG.md` top heading (2.3.0) is stale relative to `package.json` (2.13.0) | None for this change | Only `## Unreleased` is added; backfilling history is out of scope. |
| ASSUMPTION-004 | No unit test asserts the workflow contents (V11) | Editing the workflow cannot break `vitest` | Re-verified by TEST-006. |
| ASSUMPTION-005 | The user will merge the PR and trigger the first publish themselves | The migration is not proven until then | Stated in HANDOFF; TEST-010 is deferred. |

## Related Specifications

- npm — *Trusted publishing for npm packages*: <https://docs.npmjs.com/trusted-publishers> (sections: how it works, GitHub Actions configuration, configuration expiry, automatic provenance generation, migration tip, troubleshooting).
- npm — *Generating provenance statements*: <https://docs.npmjs.com/generating-provenance-statements>.
- `docs/spike-npm-publishability.md` — why the package publishes as a scaffold and what `publishConfig` is for (not edited; see D9).
- `docs/research-shipping-workflows-to-consumers.md` — why the `github.repository` guard exists and what a consumer inherits if they adapt the file (F3, A8).
- `.github/workflows/npm-publish.yml` — current state, including the guards this plan preserves.
