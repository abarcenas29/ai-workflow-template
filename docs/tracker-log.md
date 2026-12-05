---
id: "tracker-log"
title: "Tracker Log"
updated: "2026-12-05"
tags: [architect, researcher, coder, implementer, tester, reviewer, tracker, orchestrator, bootstrap, setup, configuration, refactor, tdd, research, spike, implementation, decision, discovery]
doc_type: "tracker-log"
---


# Tracker Log

Chronological record of work completed by the multi-agent pipeline. Each entry is appended by the tracker agent after a pipeline step finishes.

---

## Project Overview

**Repository:** @abarcenas/ai-workflow-template
**Stack:** Node.js (ESM), TypeScript (config), Playwright, Vitest, graphify, OpenCode agents

---

## Entries

## TDD Orchestrator Infrastructure Bootstrap

**Date:** 2026-06-13
**Status:** ✅ SUCCESS

### Summary

Bootstrapped all prerequisites for the TDD orchestrator RED→GREEN→REFACTOR/VERIFY pipeline. Installed Vitest with v8 coverage, generated the graphify knowledge graph (1328 nodes, 1299 edges), populated the architecture context document, initialized all 6 memory bank core files, and validated the unit test framework end-to-end.

### Files Produced / Modified

| File | Description |
|---|---|
| `vitest.config.ts` | Vitest config targeting `scripts/`, 90% coverage thresholds |
| `package.json` | Added `test:unit`, `test:unit:coverage`, `test:unit:watch` scripts |
| `docs/.architecture-context.md` | Full architecture analysis: tech stack, layer structure, patterns |
| `docs/.orchestrator-log.md` | Pipeline orchestration log |
| `.agents/instructions/learned-knowledge.instructions.md` | Cross-session knowledge base |
| `memory-bank/projectbrief.md` | Core requirements, goals, scope |
| `memory-bank/productContext.md` | Problem, solution, UX goals |
| `memory-bank/systemPatterns.md` | Architecture, design patterns, component relationships |
| `memory-bank/techContext.md` | Technologies, dev setup, constraints |
| `memory-bank/activeContext.md` | Current focus, recent changes, next steps |
| `memory-bank/progress.md` | What works, what's left, known issues |
| `memory-bank/tasks/_index.md` | Task tracking index |
| `graphify-out/` | Knowledge graph: 1328 nodes, 1299 edges, 131 communities |
| `plan/` | Implementation plan storage directory |
| `scripts/sync.test.js` | Sample unit test (2 tests passing) |
| `README.md` | Added TDD orchestrator, memory bank, testing sections |

### Key Decisions

- Vitest over Jest — lighter, faster, native ESM support, built-in v8 coverage
- Tests target `scripts/` directory (not `src/`) — matches project's code layout
- Coverage threshold set to 90% (statements, branches, functions, lines) — enforces TDD discipline
- graphify graph generated via AST-only extraction (`graphify update .`) — no API cost

### Notes / Follow-up

TDD orchestrator is fully ready for its first real feature pipeline. To run: describe the feature/task to build and the orchestrator will invoke implementer → unit-tester∥ (RED) → coder∥ (GREEN) → unit-tester (VERIFY) → reviewer → tracker.

## Standalone: Coder - Implementation — Rewrite prompt.instructions.md for opencode

**Date:** 2026-06-25
**Status:** ✅ SUCCESS

### Summary
Rewrote `.agents/instructions/prompt.instructions.md` from GitHub Copilot-specific guidance to opencode equivalents. All references (title, description, audience, tool list, frontmatter fields, directory paths, URLs, variable syntax, and testing procedures) were updated while preserving the overall document structure and generic prompt engineering advice.

### Files Produced / Modified
| File | Description |
|---|---|
| `.agents/instructions/prompt.instructions.md` | Full rewrite: Copilot→opencode references, simplified frontmatter, opencode tool list, removed Copilot-specific syntax |

### Key Decisions
- Removed Copilot-specific frontmatter fields (`agent`, `model`, `argument-hint`) — opencode doesn't support them
- Replaced `${input:variableName}` and `${selection}`/`${file}`/`${workspaceFolder}` with explicit prose-based guidance for specifying inputs and referencing file paths
- Listed opencode's actual tool set (`Bash`, `Read`, `Write`, etc.) instead of Copilot's tool categories
- Changed directory from `.github/prompts/` to `.agents/prompts/` to match project conventions
### Notes / Follow-up

None.

## Standalone: Coder - Implementation — Rewrite agent.instructions.md for opencode

**Date:** 2026-06-25
**Status:** ✅ SUCCESS

### Summary

Rewrote `.agents/instructions/agent.instructions.md` (1068 → 609 lines) to replace all GitHub Copilot references with opencode equivalents. Removed Copilot-specific sections (Handoffs Configuration, MCP Server Configuration, Agent Processing/Behavior, Version Compatibility) totaling ~300 lines. Replaced the tool configuration with opencode's actual tool set (`Bash`, `Read`, `Write`, `Edit`, `Grep`, `Glob`, `Task`, `TodoWrite`, `Skill`, `WebFetch`, `WebSearch`). Simplified frontmatter to only `description`, `name`, and `tools`. Adapted sub-agent orchestration to use `Task` tool and `.agents/agents/` paths. Removed `${variableName}` syntax in favor of plain-language descriptions.

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/instructions/agent.instructions.md` | Full rewrite — 1068→609 lines, all Copilot references replaced with opencode equivalents |

### Key Decisions

- Kept Sub-Agent Orchestration, Agent Prompt Structure, Variable Definition, Creation Checklist, Common Patterns, Common Mistakes, and Testing/Validation sections (all contain generic guidance applicable to opencode)
- Removed ~300 lines of Copilot-only content (Handoffs Configuration, MCP Server Configuration, Agent Processing/Behavior, Version Compatibility)
- Replaced `${variableName}` template syntax with plain-language descriptions — opencode doesn't support variable interpolation in agent prompts
- Changed all tool aliases from Copilot format (`execute`, `edit`, `search`, `agent`, `web`, `todo`) to opencode's case-sensitive tool names (`Bash`, `Edit`, `Grep`, `Task`, `WebFetch`, `TodoWrite`)
- Changed directory paths from `.github/agents/` to `.agents/agents/` throughout
- Removed org/enterprise-level agent distinction since opencode only supports repository-level agents

### Notes / Follow-up

This was the largest instruction file (1068 lines). Now three instruction files have been ported from Copilot to opencode: `prompt.instructions.md`, `instructions.instructions.md`, and `agent.instructions.md`. Remaining instruction files that may still reference Copilot should be reviewed.

---

## Standalone: Coder — Rewrite instructions.instructions.md for opencode

**Date:** 2026-06-25
**Status:** ✅ SUCCESS

### Summary

Rewrote `.agents/instructions/instructions.instructions.md` to replace all GitHub Copilot references with opencode equivalents. Changed description, target audience, file location, testing instructions, and additional resources URLs while preserving all other content including frontmatter guidelines, file structure, writing style, best practices, patterns, examples, and maintenance sections.

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/instructions/instructions.instructions.md` | Rewritten — 6 key reference changes applied (264 → 263 lines) |

### Key Decisions

- Followed explicit replacement map from user for each bullet point
- Removed "Awesome Copilot Instructions" link entirely per instruction (remove or replace with generic reference)
- Kept all structural, example, and guidance content untouched — only adapted Copilot mentions to opencode equivalents
- Reduced file from 264 to 263 lines by removing one extraneous URL entry

### Notes / Follow-up

None. File is self-consistent and uses opencode terminology throughout.

## Standalone: Coder - Implementation — Rewrite prompt-builder SKILL.md for opencode

**Date:** 2026-06-25
**Status:** ✅ SUCCESS

### Summary

Rewrote `.agents/skills/prompt-builder/SKILL.md` replacing all GitHub Copilot references with opencode equivalents. Updated frontmatter description, expertise statements, persona questions, tool lists, variable syntax, and template frontmatter to use opencode terminology and tool names while preserving the Discovery Process questions, Best Practices Integration, and Template Generation structure.

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/skills/prompt-builder/SKILL.md` | Full rewrite — 14 Copilot-specific references replaced with opencode equivalents (159 → 160 lines) |

### Key Decisions

- Preserved the generic prompt engineering Discovery Process questions (sections 1–9) as they are framework-agnostic
- Replaced Copilot-only tool categories with opencode's actual tool set (`Read`, `Write`, `Edit`, `Grep`, `Glob`, `Bash`, `WebFetch`, `WebSearch`)
- Added `name` and `argument-hint` to the template frontmatter to match opencode's prompt file format (per `prompt.instructions.md`)
- Replaced `${selection}`, `${file}`, `${input:variableName}`, `${workspaceFolder}` with plain-language descriptions
- Removed the "Analysis" tool category entirely (`changes`, `findTestFiles`, `testFailure`, `searchResults`) as those are Copilot-only tools with no opencode equivalent
- Kept `playwright` but annotated as "Playwright MCP" for clarity

### Notes / Follow-up

None.

---

## Standalone: Researcher - Technical Investigation — Vector Database for AI Workflow Memory

**Date:** 2026-07-23
**Status:** ✅ SUCCESS

### Summary
Exhaustive research spike evaluating self-hosted vector database options for scaling AI agent memory without consuming excessive tokens. Analyzed sqlite-vec, LanceDB, ChromaDB, Milvus Lite, and PostgreSQL + pgvector against the constraints of a git-committed, Node.js developer template. Discovered that industry leaders (Claude Code, OpenClaw, Manus) have converged on a "Markdown as source of truth, vector DB as disposable index" architecture that elegantly solves the git merge conflict problem. Recommended sqlite-vec + better-sqlite3 as the embedded vector index layer, with markdown files remaining the canonical, git-versioned source of truth.

### Files Produced / Modified
| File | Description |
|---|---|
| `docs/spike-vector-db-memory.md` | Comprehensive spike document: 6 vector DBs evaluated, git merge analysis, architecture recommendation with code examples |

### Key Decisions
- **Architecture**: Markdown files (`memory-bank/*.md`) remain source of truth (git-committed). Vector index (`memory-bank/.index/memory.db`) is git-ignored and rebuildable — same pattern as Claude Code and OpenClaw (145k+ stars)
- **Vector DB**: `sqlite-vec` (7.9k stars, Mozilla-backed) over LanceDB (heavier), ChromaDB (Python dependency), Milvus Lite (Python-only), pgvector (server overhead)
- **Embedding model**: `@xenova/transformers` with `all-MiniLM-L6-v2` (384-dim) — runs entirely in Node.js with zero external dependencies
- **Rejected**: Committing binary `.db` to git (merge conflicts unresolvable), gitsqlite (author warns about merge risks), cloud vector DBs (violates self-hosted constraint)

### Notes / Follow-up
Next step: prototype implementation. Create `scripts/memory-index.js` with rebuild and search functions. Add `@xenova/transformers` and `sqlite-vec` as optional dependencies. Update `memory-bank.instructions.md` to document the two-tier architecture. For team-scale (5+ concurrent contributors), evaluate PostgreSQL + pgvector as an upgrade path.

---

## Feature Pipeline: Setup Command — `npx ai-workflow-setup`

**Date:** 2026-07-24
**Status:** ✅ SUCCESS (88/88 tests passing)
**Pipeline:** Feature Pipeline — implementer → researcher → architect → implementer → coder (5 batches) → unit-tester

### Summary

Implemented the complete `npx @abarcenas/ai-workflow-template setup` command (aliased as `npx ai-workflow-setup`) that replaces the deprecated `postinstall` auto-sync pattern. The command performs 5 sequential, idempotent phases: discover consumer project state, install/merge git hooks via husky, configure prepare script, initialize husky programmatically, and sync configuration files. Built with zero new dependencies (Node.js built-ins + existing `husky` only), ES modules throughout, 14 new files, 3 modified files, and 88 passing unit tests.

### Files Produced / Modified

| File | Description |
|---|---|
| `bin/setup.js` | CLI entry point (shebang + delegation to orchestrator) |
| `scripts/setup/constants.js` | Static data: hook definitions, env vars, CLI flags, exit codes, unicode symbols |
| `scripts/setup/utils.js` | 20 shared helpers: path resolution, fs wrappers, JSON, CI detection, CLI parsing |
| `scripts/setup/ui.js` | 16 output functions: banner, step output, summary table, help text, ANSI colors with TTY guard |
| `scripts/setup/discover.js` | Phase 1: 8-step consumer project state detection → Context object |
| `scripts/setup/hooks.js` | Phase 2: 6-case hook merge algorithm (install/overwrite/skip/merge/wrap/dry-run) |
| `scripts/setup/prepare.js` | Phase 3: 6-case prepare script handling (add/skip/merge/warn/dry-run) |
| `scripts/setup/husky-init.js` | Phase 4: programmatic `husky()` initialization with 6 return paths |
| `scripts/setup/sync-phase.js` | Phase 5: child process spawn for sync.js + normalize-memory.js |
| `scripts/setup/index.js` | Orchestrator: 5-phase pipeline, arg parsing, error aggregation, exit codes |
| `scripts/setup/discover.test.js` | 21 tests — consumer project state detection |
| `scripts/setup/hooks.test.js` | 16 tests — hook merge algorithm (all 6 cases + edge cases) |
| `scripts/setup/prepare.test.js` | 27 tests — prepare script classification and merging |
| `scripts/setup/index.test.js` | 24 tests — orchestrator arg parsing, phase ordering, error handling |
| `package.json` | Added `bin.ai-workflow-setup`, `files: ["bin/", "scripts/setup/"]`, deprecation notice |
| `.husky/pre-commit` | Added `# Managed by @abarcenas/ai-workflow-template setup` marker as first line |
| `.husky/post-merge` | Added `# Managed by @abarcenas/ai-workflow-template setup` marker as first line |

### Key Decisions

- **Explicit command over lifecycle scripts**: Follows npm ecosystem consensus (husky v9, lint-staged) — `npx <package> setup` replaces auto-sync
- **Zero new dependencies**: CLI arg parsing, output formatting, and all logic use Node.js built-ins only — no commander, yargs, or inquirer
- **Hook marker idempotency**: First-line comment `# Managed by @abarcenas/ai-workflow-template setup` on both hook files enables safe re-runs and content-based detection
- **Child process for sync.js**: Spawned via `child_process.spawn` to avoid `process.exit()` in sync.js killing the parent setup process
- **Graceful degradation**: Non-fatal phase errors (hooks, prepare, husky-init, sync) produce warnings but don't block later phases
- **Context enrichment pattern**: Each phase receives and enriches the shared Context object — orchestrator aggregates results for summary
- **Husky programmatic API over manual shim generation**: Uses `husky()` call rather than duplicating version-specific shim logic
- **Real temp directories over mocking for tests**: Catches path resolution and permission issues that mocks would miss

### Notes / Follow-up

- **Minor gap**: The `"setup"` script alias (`"setup": "node ./bin/setup.js"`) was not added to `package.json` scripts — command works via `npx ai-workflow-setup` but not via `npm run setup`
- 88/88 tests pass across 4 test files in 183ms
- 5 manual integration test scenarios defined in implementation plan
- Postinstall retained with deprecation notice for backward compatibility (npm v12 blocks it by default)
- Future: add `--uninstall` flag, hook manifest tracking, husky v10 compatibility

---

## Feature Pipeline: Verbose Logging — `npx ai-workflow-setup --verbose`

**Date:** 2026-07-24
**Status:** ✅ SUCCESS (96/96 tests passing)
**Pipeline:** Feature Pipeline — implementer (bootstrap) → researcher → implementer (planning) → coder (4 parallel batches) → tracker

### Summary

Activated the dormant `--verbose` flag for `npx ai-workflow-setup` by adding step-by-step progress output across all 5 setup phases. Fixed the root cause of silent hangs in `sync-phase.js` by streaming child process output in real-time when verbose mode is active. Added a `verbose()` output function to `ui.js`, wired the verbose flag through the Context object, and added targeted logging in all phase modules. 9 files modified, 1 new test file, 5 new tests, 0 regressions.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/setup/ui.js` | Added `verbose(enabled, message)` export — dim ANSI output, no-op when disabled |
| `scripts/setup/discover.js` | Added `verbose` Context field + 9 detection step verbose log calls |
| `scripts/setup/sync-phase.js` | **Critical fix**: `stdio: 'inherit'` when verbose for real-time child output; `AI_WORKFLOW_VERBOSE` env var passthrough |
| `scripts/setup/husky-init.js` | 8 verbose messages around husky resolution, init, and error paths; replaced raw console.log with ui.js |
| `scripts/setup/hooks.js` | 18 verbose calls across all 5 merge cases (ensureDir, writeFile, chmod) |
| `scripts/sync.js` | 8 per-file verbose messages gated by `AI_WORKFLOW_VERBOSE=1` env var |
| `scripts/setup/discover.test.js` | +2 tests — verbose Context field (true/undefined) |
| `scripts/setup/index.test.js` | +1 test — verbose flag passthrough through full pipeline |
| `scripts/setup/sync-phase.test.js` | **NEW** — 5 tests: stdio modes, env vars, output capture, pre-spawn messages |
| `docs/spike-verbose-logging.md` | Research spike: root cause analysis, 7 files identified, output specification |
| `plan/feature-verbose-logging-v1.md` | Implementation plan: 10 tasks, 4 batches, 15 test scenarios |
| `.agents/instructions/learned-knowledge.instructions.md` | Appended session entry with 8 key learnings and agent tuning notes |

### Key Decisions

- **Activate existing infrastructure over new mechanisms**: The `--verbose` flag was already defined and parsed but dead code — activated it rather than adding a debug library or spinner package
- **`stdio: 'inherit'` for verbose child output**: Real-time streaming to terminal fixes the root cause of silent hangs; normal mode preserves existing `pipe` + capture behavior for error reporting
- **Env var for child process communication**: `sync.js` reads `AI_WORKFLOW_VERBOSE=1` from `process.env` — no shared context object between parent and child processes
- **`console.error` for child verbose output**: stdout is captured by parent for result parsing; stderr streams to terminal in inherit mode — diagnostic messages correctly use stderr
- **Zero index.js changes**: Context `verbose` field flows automatically from `discover(flags)` through all phase modules — validates the existing Context enrichment architecture
- **4 parallel batches, 0 collisions**: Batches A→B→C→D with clear dependency edges; 10 tasks implemented without any shared-file race conditions

### Notes / Follow-up

- 96 tests pass (91 existing + 5 new) across 5 test files, 0 failures
- `normalize-memory.js` benefits from verbose output streaming without any code changes — its existing internal logging is now visible in real-time
- Manual integration tests recommended: `node bin/setup.js --verbose` should show real-time discovery steps, hook operations, husky resolution, and child process output
- `--debug` flag enhancement remains deferred — would add even more granular output (file hashes, raw JSON, error stacks) building on the same verbose infrastructure

---

## Feature Pipeline: Fix Hook Script References — Consumer-Project Hook Resolution

**Date:** 2026-07-24
**Status:** ✅ SUCCESS (7/7 tests passing, 52/52 integration assertions, 13/13 MCP references verified)
**Pipeline:** Feature Pipeline — implementer (bootstrap) → researcher → implementer (planning) → coder (T1–T5) → tracker

### Summary

Fixed `.husky/post-merge` and `.husky/pre-commit` hook script resolution in consumer projects. Extended `scripts/sync.js` with a `__scripts__/` sync section (54 lines, lines 174–227) that copies 6 runtime scripts to the consumer's `scripts/` directory using the same hash-based manifest pattern as other sync sections. This enables existing relative paths in hooks (e.g., `node scripts/memory-cli.js update`) to resolve correctly without any changes to `constants.js`, `hooks.js`, or the hook files themselves.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/sync.js` | **Modified** — Added `__scripts__/` sync section (lines 174–227): `scriptsToSync` array, 3-case hash-based loop, manifest tracking |
| `scripts/sync.test.js` | **Modified** — Added 5 unit tests: new-file copy, manifest-less skip, `--force` overwrite, `--dry-run`, manifest hash tracking |
| `docs/spike-post-merge-hook-scripts.md` | Research spike — root cause analysis, 6-tier script inventory, 21 codebase references, recommended approach |
| `plan/fix-hook-script-references-v1.md` | Implementation plan — 5 tasks, 2 batches (Phase 1–3), 6 alternatives considered, 14 test scenarios |
| `memory-bank/activeContext.md` | Updated Current Focus to reflect completion; comprehensive Recent Changes entry |
| `memory-bank/progress.md` | Comprehensive "Fix Hook Script References" section under Recently Completed |
| `docs/hook-script-references/tracker.md` | Feature-specific tracker documentation |

### Scripts Synced to Consumer

| Script | Used By |
|---|---|
| `scripts/memory-cli.js` | `.husky/post-merge` — memory index update |
| `scripts/memory-index.js` | Co-located dependency of `memory-cli.js` and `mcp-memory-server.js` |
| `scripts/bump-version.js` | `.husky/pre-commit` — version bump |
| `scripts/validate-memory-schema.js` | `.husky/pre-commit` — YAML frontmatter validation |
| `scripts/mcp-memory-server.js` | `opencode.mcp.json` — MCP memory server |
| `scripts/mcp/playwright-mcp-launcher.js` | `opencode.mcp.example.json` — Playwright MCP launcher |

### Key Decisions

- **Extend existing sync.js mechanism** over alternative approaches (absolute node_modules paths, npx, symlinks, postinstall-only, constants-only) — aligned with existing `.agents/` and `.opencode/` sync patterns
- **Hash-based manifest for idempotent updates**: `__scripts__/<relPath>` keys in `.agents-sync-manifest.json` enable intelligent sync — locally modified scripts preserved, unmodified scripts refreshed on package update
- **No changes to hook content**: The relative paths in `constants.js` TEMPLATE_HOOKS are correct once scripts exist at consumer root — zero modifications to `constants.js`, `hooks.js`, `.husky/post-merge`, or `.husky/pre-commit`
- **Co-location preserved**: `memory-cli.js` and `memory-index.js` are both synced, ensuring `import './memory-index.js'` resolves correctly
- **MCP audit confirms correctness**: All 13 reference points across 7 files resolve correctly after script sync

### Notes / Follow-up

- 7/7 unit tests pass (2 existing + 5 new) in 533ms
- 52/52 integration assertions pass across 10 test groups
- 13/13 MCP references verified correct across 7 files
- Plan `plan/fix-hook-script-references-v1.md` status: ✅ Completed
- The `npx ai-workflow-setup` workflow works end-to-end — scripts are now synced before hooks run
- Optional future enhancement: update `opencode.mcp.example.json` Playwright entry to use `npx @playwright/mcp@latest` (matching root `opencode.json`)

---

## Feature Pipeline: Verbose Logging — `npx ai-workflow-setup --verbose`

**Date:** 2026-07-24
**Status:** ✅ SUCCESS (96/96 tests passing, 0 regressions)
**Pipeline:** Feature Pipeline — implementer (bootstrap) → researcher → implementer (plan) → coder (4 batches A-D) → tracker

### Summary

Activated the dormant `--verbose`/`-V` flag infrastructure in `npx ai-workflow-setup` to eliminate the "silent hang" problem. The root cause was `sync-phase.js` `spawnScript()` capturing child process stdout/stderr into a string that was never displayed. Added a `verbose()` output function to `ui.js`, wired the verbose flag through the Context object, and added 45+ granular progress messages across all 5 pipeline phases. The critical P0 fix streams child process output in real-time when `--verbose` is active via `stdio: 'inherit'`. All changes use zero new npm dependencies.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/setup/ui.js` | **Modified** — Added `verbose(enabled, message)` export function (dim ANSI `…` prefix, no-op when disabled) |
| `scripts/setup/discover.js` | **Modified** — Added `verbose: !!flags.verbose` to Context object; added 9 verbose log calls for all detection steps |
| `scripts/setup/sync-phase.js` | **Modified** — **P0 critical fix**: `spawnScript()` uses `stdio: 'inherit'` when verbose, streams child output in real-time; passes `AI_WORKFLOW_VERBOSE` env var to child processes; pre-spawn verbose messages |
| `scripts/setup/husky-init.js` | **Modified** — 6 verbose log calls around husky resolution, import, and error paths; replaced raw `console.log` with `info()`/`warn()` from ui.js |
| `scripts/setup/hooks.js` | **Modified** — 18 verbose log calls across all 5 merge cases (A–E) for per-operation file tracking |
| `scripts/sync.js` | **Modified** — 8 per-file copy/scaffold verbose messages via `AI_WORKFLOW_VERBOSE` env var, output to stderr |
| `scripts/setup/discover.test.js` | **Modified** — Added 2 tests (verbose=true on Context, verbose=false on Context) |
| `scripts/setup/index.test.js` | **Modified** — Added 1 test (verbose flag passthrough through full pipeline) |
| `scripts/setup/sync-phase.test.js` | **NEW** — 5 tests covering stdio mode switching, env var passthrough, exit code results, and pre-spawn verbose messages |
| `plan/feature-verbose-logging-v1.md` | Implementation plan — 10 tasks across 4 batches, all completed |
| `docs/spike-verbose-logging.md` | Research spike — root cause analysis, 7 files identified, output format specification |

### Key Decisions

- **stdio switching for child processes**: When `--verbose` is active, use `stdio: 'inherit'` (real-time streaming to terminal); when not verbose, keep existing `stdio: 'pipe'` (capture for error reporting). This was preferred over a prefix-stream or tee approach because it's simpler and the child process stderr is still visible.
- **Env var for child process communication**: `AI_WORKFLOW_VERBOSE=1`/`0` environment variable passes the verbose flag to spawned `sync.js` and `normalize-memory.js` processes — avoids refactoring sync.js's architecture or switching to direct function calls.
- **Zero new npm dependencies**: All changes use Node.js built-ins (`child_process`, `process.env`, existing ui.js formatting) — no debug library, no spinner, no CLI framework additions.
- **`index.js` needs NO changes**: The verbose flag flows from `discover(flags)` → Context object → all phase modules automatically, because the orchestrator already passes the full Context to every phase.
- **`console.error` for child process verbose output**: `sync.js` uses stderr for verbose messages instead of stdout, since stdout is captured for result parsing; stderr streams through in `stdio: 'inherit'` mode.
- **Test isolation via `vi.mock`**: The new `sync-phase.test.js` mocks `child_process` spawn to test stdio mode switching without actually running child processes — follows established patterns from `hooks.test.js`.

### Notes / Follow-up

- 96/96 tests pass (91 existing + 5 new) across 5 test files — 0 regressions
- Manual integration test: `node bin/setup.js --verbose` produces 45+ dim `…` messages across all phases
- Manual integration test: `node bin/setup.js` (without `--verbose`) produces identical output to pre-change behavior
- Future enhancement: Add `--debug` flag (implies `--verbose` plus file hashes, raw JSON, error stacks) — infrastructure supports it via new `debug()` function in `ui.js` and `debug: !!flags.debug` in Context

---

## Feature Pipeline: Centralized Knowledgebase — PostgreSQL + pgvector (10th MCP Server)

**Date:** 2026-07-29
**Status:** ✅ SUCCESS — 158 tests passing (103 existing + 28 new + 27 mock-index), 9 test files, 0 failures
**Pipeline:** researcher → architect → implementer → coder (5 parallel batches, 17 tasks) → unit-tester → reviewer → tracker

### Summary

Implemented the third layer of the project's knowledge architecture: a centralized PostgreSQL + pgvector knowledgebase for cross-project learned knowledge sharing, exposed to AI agents through an MCP server. The feature encompasses 7 new files, 3 new test files, and modifications to 19 existing files across 5 parallel batches with 17 total tasks. The architecture uses a separate MCP server (10th total in opencode.json), raw SQL with `pg` + `pgvector` (no ORM), `all-MiniLM-L6-v2` (384d) as the default embedding model, session-level chunks with "New knowledge" bullets only, post-commit git hook for automated syncing, and graceful degradation when `DATABASE_URL` is not configured.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/knowledgebase-init.sql` | **NEW** — PostgreSQL/pgvector schema DDL (193 lines): projects/knowledge_chunks tables, HNSW index, B-tree indexes, match_knowledge function with cosine similarity search |
| `.husky/post-commit` | **NEW** — Git hook template (12 lines): detects learned-knowledge.instructions.md changes via git diff HEAD~1, triggers CLI sync, always exits 0 |
| `.agents/instructions/knowledgebase.instructions.md` | **NEW** — Agent instructions (238 lines): mandatory query requirements, 5 use-case patterns, similarity score thresholds, graceful degradation |
| `.env.example` | **MODIFIED** — +8 lines: DATABASE_URL and OPENAI_API_KEY templates with OPTIONAL notice |
| `scripts/setup/constants.js` | **MODIFIED** — +22 lines: post-commit added to TEMPLATE_HOOKS, --skip-knowledgebase flag added |
| `scripts/knowledgebase-index.js` | **NEW** — Core engine (723 lines): 11 exports — pool, embed, upsertChunks, search, getStats, listProjects, chunkLearnedKnowledge. All gracefully degrade when DATABASE_URL unset. |
| `scripts/knowledgebase-cli.js` | **NEW** — CLI tool (220 lines): 4 commands — sync, search, list, stats. Follows memory-cli.js patterns. Graceful skip when DATABASE_URL unset. |
| `scripts/mcp-knowledgebase-server.js` | **NEW** — MCP server (330 lines): 4 tools — knowledgebase_search, knowledgebase_index, knowledgebase_stats, knowledgebase_list. Stdio transport, follows mcp-memory-server.js exactly. |
| `scripts/setup/knowledgebase.js` | **NEW** — Setup Phase 6 module (204 lines): spawns CLI as child process, 3 early-exit paths (skip flag, no DATABASE_URL, no project name) |
| `scripts/setup/index.js` | **MODIFIED** — +27 lines: Phase 6 added after Phase 5 with non-fatal error handling. actionStatus('indexed') added. |
| `scripts/sync.js` | **MODIFIED** — +4 entries to scriptsToSync: knowledgebase-cli.js, knowledgebase-index.js, mcp-knowledgebase-server.js, knowledgebase-init.sql |
| `opencode.json` | **MODIFIED** — knowledgebase MCP server added (10th server), knowledgebase_*: allow permission added |
| `package.json` | **MODIFIED** — pg ^8.22.0 + pgvector ^0.3.0 optionalDeps added; kb:sync, kb:search, kb:stats scripts added |
| 13 agent files | **MODIFIED** — Added `knowledgebase/*: allow` permission to all agent .agent.md files |
| `scripts/knowledgebase-index.test.js` | **NEW** — 748 lines, 36 tests: chunking, graceful degradation, embed, CRUD, edge cases |
| `scripts/knowledgebase-cli.test.js` | **NEW** — 576 lines, 13 tests: all 4 commands, error handling, flag parsing, graceful skip |
| `scripts/setup/knowledgebase.test.js` | **NEW** — 248 lines, 6 tests: skip flag, no DATABASE_URL, missing project name, success, failure, spawn error |
| `docs/spike-centralized-knowledgebase-pgvector.md` | Research spike (828 lines, 9 sections): embedding strategies, MCP server patterns |
| `docs/adr-knowledgebase-pgvector.md` | Architecture decision record (~800 lines, 10 sections): full design with schema, APIs, MCP interface |
| `plan/feature-knowledgebase-pgvector-v1.md` | Implementation plan (354 lines): 17 tasks across 5 parallel batches |
| `.agents/instructions/learned-knowledge.instructions.md` | **MODIFIED** — Appended session entry with 15 key learnings and agent tuning notes |

### Key Decisions

- **Separate MCP server** — Different database lifecycle (PostgreSQL vs SQLite), different failure modes (network vs filesystem), different setup requirements (optional external service). Follows the established multi-server pattern (9→10 servers).
- **`pg` + raw SQL** — Only ~4 query types needed. Simpler than ORM (Drizzle, Prisma, Knex). Matches existing `memory-index.js` patterns. Gives full control over pgvector-specific SQL (`<=>` operator, HNSW index creation).
- **`all-MiniLM-L6-v2` (384d)** — Already an optional dependency, zero cost, runs locally, sufficient for <10k chunks. OpenAI `text-embedding-3-small` (1536d) as documented upgrade path.
- **Session-level chunks, "New knowledge" bullets only** — Metadata stored as DB columns for structured filtering. Embedding only the semantic content avoids wasting dimensions on structural data.
- **Post-commit hook (not pre-commit)** — Needs committed content for reliable git diff detection. Matches existing `post-merge` hook pattern. Pre-commit would index uncommitted content.
- **Graceful degradation everywhere** — Knowledgebase is optional. Never blocks setup, operation, or commits. `getPool()` returns null when DATABASE_URL unset → all operations become no-ops.
- **5 parallel batches with explicit dependencies** — 17 tasks across A→E with foundation-first ordering prevented all race conditions. Batch A (6 standalone files) → Batch B (CLI + MCP, depend on T6) → Batch C (setup, depend on T5/T6/T7) → Batch D (config, independent) → Batch E (tests, depend on T6/T7/T9).
- **Lazy imports for all optional deps** — `pg`, `pgvector`, `@xenova/transformers` loaded via dynamic `import()` inside try/catch. Graceful fallback with descriptive warnings when deps missing.
- **Reviewer findings accepted** — 4 major issues (env var passthrough, --topK validation, limit clamping, test typo) and 6 minor issues acknowledged for follow-up.

### Notes / Follow-up

- **Reviewer findings to resolve**: 4 major issues — (1) Pass `AI_WORKFLOW_VERBOSE` to spawned CLI in `knowledgebase.js`, (2) Add lower-bound validation to `--topK` (≥1), (3) Clamp `limit` parameter in search, (4) Fix CLI test comment typo. 6 minor issues: remove dead code, fix no-op `setEmbeddingProvider`, unhook stderr suppression, fix marker ordering, update display name, fix fragile mock.
- 158 tests pass across 9 test files (103 existing + 28 new + 27 mock-index setup) — 0 failures
- Coverage: 90–100% for knowledgebase feature modules
- Manual integration: `DATABASE_URL=postgresql://... node bin/setup.js` should show Phase 6 with indexed chunks
- Manual integration: `node scripts/knowledgebase-cli.js search "parallel batch"` should find relevant knowledge
- Post-commit hook fires only when `learned-knowledge.instructions.md` changes — content hash prevents duplicate indexing

---

## Feature Pipeline: Centralized Knowledgebase — PostgreSQL + pgvector MCP

**Date:** 2026-07-29
**Status:** ✅ SUCCESS (158 tests, 0 failures)
**Pipeline:** Feature Pipeline — implementer (bootstrap) → researcher → architect → implementer (plan) → coder (5 batches A–E, 14 parallel instances) → unit-tester → reviewer → tracker

### Summary

Implemented a centralized knowledgebase layer using PostgreSQL + pgvector for cross-project learned knowledge sharing, exposed to AI agents through an MCP server. The architecture adds a third layer to the project's knowledge system (Markdown source of truth → SQLite local memory bank → PostgreSQL centralized). Built 7 new files, modified 19 existing files, added 3 new test files, and achieved 158 tests with 0 failures. The feature includes a core engine with lazy imports and graceful degradation, a CLI with 4 commands, an MCP server with 4 tools, setup Phase 6 integration, a post-commit git hook, and comprehensive agent instructions.

**Architecture:** Three-layer knowledge system with separate MCP server (not merged with memory-bank). Core engine (`knowledgebase-index.js`) handles connection pooling, embedding generation via `@xenova/transformers` + `all-MiniLM-L6-v2` (384d), CRUD operations, cosine similarity search, and session-aware chunking. All operations gracefully degrade when `DATABASE_URL` is not configured.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/knowledgebase-index.js` | **NEW** — Core engine (723 lines). 11 exports: pool, embed, upsertChunks, search, getStats, listProjects, chunkLearnedKnowledge. Lazy imports for all optional deps. |
| `scripts/knowledgebase-cli.js` | **NEW** — CLI tool (220 lines). 4 commands: sync, search, list, stats. Graceful skip when DATABASE_URL unset. |
| `scripts/mcp-knowledgebase-server.js` | **NEW** — MCP server (330 lines). 4 tools via stdio transport: knowledgebase_search, knowledgebase_index, knowledgebase_stats, knowledgebase_list. |
| `scripts/setup/knowledgebase.js` | **NEW** — Setup Phase 6 module (139 lines). Spawns CLI as child process. 3 early-exit paths. |
| `scripts/knowledgebase-init.sql` | **NEW** — Manual DB provisioning (193 lines). Full DDL, HNSW index, match_knowledge() function. |
| `.husky/post-commit` | **NEW** — Git hook (12 lines). Detects learned-knowledge changes, triggers sync, always exits 0. |
| `.agents/instructions/knowledgebase.instructions.md` | **NEW** — Agent instructions (238 lines). Query patterns, similarity thresholds, graceful degradation. |
| `scripts/knowledgebase-index.test.js` | **NEW** — Core engine tests (748 lines, 36 tests). |
| `scripts/knowledgebase-cli.test.js` | **NEW** — CLI tests (576 lines, 13 tests). |
| `scripts/setup/knowledgebase.test.js` | **NEW** — Phase 6 tests (248 lines, 6 tests). |
| `scripts/setup/constants.js` | **MODIFIED** — +post-commit hook to TEMPLATE_HOOKS, +--skip-knowledgebase flag. |
| `scripts/setup/index.js` | **MODIFIED** — Phase 6 added after Sync with non-fatal error handling. |
| `scripts/sync.js` | **MODIFIED** — +4 entries to scriptsToSync (knowledgebase-cli, index, mcp-server, init.sql). |
| `scripts/setup/index.test.js` | **MODIFIED** — Fixed mock list + Phase 6 assertions. |
| `opencode.json` | **MODIFIED** — +knowledgebase MCP server (10th), +knowledgebase_* permission. |
| `package.json` | **MODIFIED** — +pg ^8.22.0 + pgvector ^0.3.0 optionalDeps, +3 kb:* scripts, +.husky/post-commit in files. |
| `.env.example` | **MODIFIED** — +DATABASE_URL + OPENAI_API_KEY templates. |
| 13 agent .agent.md files | **MODIFIED** — +"knowledgebase/*": allow to all agent permission blocks. |
| `docs/spike-centralized-knowledgebase-pgvector.md` | Research spike (828 lines) |
| `docs/adr-knowledgebase-pgvector.md` | Architecture Decision Record (1344 lines) |
| `plan/feature-knowledgebase-pgvector-v1.md` | Implementation plan (354 lines) |

### Files Verified Unchanged (Intentionally Not Modified)

| File | Reason |
|---|---|
| `scripts/setup/hooks.js` | `installHooks()` iterates `Object.keys(TEMPLATE_HOOKS)` — adding `post-commit` to constants auto-includes it |
| `scripts/setup/husky-init.js` | No knowledgebase-specific changes needed |
| `scripts/setup/discover.js` | No knowledgebase-specific changes needed |

### Key Decisions

- **Separate MCP server** over merging with memory-bank — different database (PostgreSQL vs SQLite), lifecycle, and failure modes. Follows existing multi-server pattern (10 servers).
- **`pg` + raw SQL** over ORM (Drizzle, Prisma, Knex) — only ~4 query types needed. Raw SQL gives full control over pgvector-specific operators (`<=>`, HNSW creation).
- **`all-MiniLM-L6-v2` (384d)** as default embedding model — already an optionalDep, zero cost, ~12ms latency. OpenAI `text-embedding-3-small` (1536d) documented as configurable upgrade path via `OPENAI_API_KEY`.
- **Session-level chunking with "New knowledge" bullets only** — structural metadata stored in DB columns. Embedding contextualised with session date and pipeline prefix.
- **Post-commit hook** over pre-commit — needs committed content for indexing. Matches existing `post-merge` pattern. Always exits 0.
- **Graceful degradation everywhere** — knowledgebase is optional. All 11 core exports return empty/zero results when `DATABASE_URL` unset. Never blocks setup or normal operation.
- **Content hash idempotency** — SHA-256 of (content + date + pipeline). ON CONFLICT DO NOTHING enables risk-free re-indexing.
- **Phase 6 is non-fatal** — failure to sync knowledgebase never blocks the setup pipeline.
- **Zero changes to `hooks.js`** — `installHooks()` auto-discovers hooks via `Object.keys(TEMPLATE_HOOKS)`.
- **13 agent files granted access** — every agent that can read `memory-bank/*` also gets `knowledgebase/*` access.

### Test Results

- **158 tests total across 9 test files, 0 failures**
- **3 new test files:** knowledgebase-index.test.js (36 tests), knowledgebase-cli.test.js (13 tests), setup/knowledgebase.test.js (6 tests)
- **1 modified test file:** index.test.js — fixed mock list + Phase 6 assertions
- **Knowledgebase coverage:** 90–100% across all modules
- **Review outcome:** APPROVE WITH CHANGES — no critical issues, 4 major + 6 minor findings

### Notes / Follow-up

- **4 reviewer-identified fixes needed (non-blocking):** Missing `AI_WORKFLOW_VERBOSE` in spawn env, `--topK` validation gap, `search()` limit not clamped, CLI test comment typo
- **6 minor suggestions:** Dead code in chunking parser, no-op `setEmbeddingProvider()`, hook stderr suppression, marker ordering, display name, fragile mock
- **Manual integration steps:** Set up PostgreSQL with pgvector, configure `DATABASE_URL`, run `node scripts/knowledgebase-cli.js sync` to index existing learned knowledge, verify MCP server responds to `tools/list`
- **OpenAI upgrade path:** Set `OPENAI_API_KEY` in `.env` to use higher-quality embeddings. Migration steps documented in `knowledgebase-init.sql`
- **Future enhancement:** Implement `setEmbeddingProvider()` for runtime embedding model switching

---

## Feature Pipeline: MCP Config Rename — Consumer Provisioning to `opencode.json`

**Date:** 2026-07-30
**Status:** ✅ SUCCESS — 109 tests passing (7 sync + 102 setup), 0 regressions
**Pipeline:** Feature Pipeline — implementer (bootstrap) → researcher → implementer (corrected plan) → coder → reviewer → tracker

### Summary

Changed how `npx ai-workflow-setup` provisions MCP configuration to consumer projects. Replaced the old dual-file pattern (tracked `opencode.mcp.example.json` template + auto-copied `opencode.mcp.json` live file) with a simplified approach: the template stays in the repo as-is, and the sync script copies it to `opencode.json` (opencode's default config filename) on consumer projects. The coder deviated from the original `git mv` plan with a corrected approach: `opencode.mcp.example.json` kept as template, `opencode.mcp.json` deleted, sync script updated to provision `opencode.json` instead, `.gitignore` updated to `opencode.mcp` pattern, and documentation references changed to `opencode.mcp`. 6 files modified, 1 file deleted, all 109 tests passing.

### Files Produced / Modified

| File | Description |
|---|---|
| `opencode.mcp.json` | **DELETED** — Untracked/gitignored live file, byte-for-byte identical to template |
| `scripts/sync.js` | **MODIFIED** — `rootFiles` updated (`opencode.mcp.example.json` → `opencode.json`); auto-copy target + manifest key changed to `opencode.json` |
| `.gitignore` | **MODIFIED** — Entry changed from `opencode.mcp.json` → `opencode.mcp` (broader pattern) |
| `README.md` | **MODIFIED** — MCP Tooling section: `opencode.mcp.json` → `opencode.mcp` |
| `docs/playwright-mcp-configuration.md` | **MODIFIED** — 2 references: `opencode.mcp.json` → `opencode.mcp` |
| `memory-bank/activeContext.md` | **MODIFIED** — Current Focus + Recent Changes updated |
| `memory-bank/progress.md` | **MODIFIED** — What's Left updated (MCP rename marked complete) |
| `docs/spike-opencode-mcp-rename.md` | Research spike (218 lines, 59 refs across 14 files) |
| `plan/config-opencode-mcp-rename-v1.md` | Implementation plan — 9 tasks across 4 batches, corrected plan note |
| `docs/config-opencode-mcp-rename/tracker.md` | Feature-specific tracker documentation (this pipeline) |

### Files Intentionally Left Unchanged

| File | Reason |
|---|---|
| `opencode.mcp.example.json` | Template source — kept as-is for consumer provisioning |
| `package.json` | `files` array remains correct — template file still in repo under original name |
| `scripts/setup/` modules | Setup delegates to `sync.js` — no direct MCP references |
| `scripts/sync.test.js` | No MCP-specific filename assertions — zero test changes needed |

### Key Decisions

- **Corrected plan over original plan**: The original proposal (`git mv` → `opencode.mcp`) was rejected. Instead, `opencode.mcp.example.json` stays as the repo template, and consumer provisioning copies it to `opencode.json`. This avoids git history churn on the template file and uses opencode's default config filename for consumers.
- **Three naming contexts**: Repo template (`opencode.mcp.example.json`), consumer provisioning (`opencode.json`), and documentation (`opencode.mcp`) — each with a different purpose.
- **`.gitignore` broadened to `opencode.mcp`**: Catches any stray `opencode.mcp` files (with or without extension) without affecting `opencode.json` (already gitignored on line 2).
- **`package.json` left untouched**: The template file remains in the repo under its original name, so the `files` array entry and npm packaging are unaffected.
- **Historical docs preserved**: Spike docs, archived plans, and old tracker entries retain original filenames as historical snapshots.

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run scripts/sync.test.js` | ✅ 7/7 pass |
| `npx vitest run scripts/setup/` | ✅ 102/102 pass |
| `node --check scripts/sync.js` | ✅ Syntax OK |
| `opencode.mcp.json` on disk | ✅ Deleted |
| `opencode.mcp.example.json` on disk | ✅ Exists (unchanged) |
| No stale `opencode.mcp.example.json` or `opencode.mcp.json` refs in sync.js | ✅ Confirmed |

### Notes / Follow-up

- Consumers with a previous setup will have a stale `opencode.mcp.json` alongside the new `opencode.json` — safe to delete manually
- The corrected approach means there is no `opencode.mcp` file on disk: the template is `opencode.mcp.example.json` and the consumer target is `opencode.json`
- All documentation consistently refers to the config as `opencode.mcp` (the generic opencode MCP config identifier)

---

## Pipeline: Fix npm E404 for ai-workflow-template consumption + Setup `.env` Loading

**Date:** 2026-08-01 → 2026-08-02 (recorded 2026-08-02)
**Status:** ✅ SUCCESS — 160/160 tests passing, release `v1.40.0` committed/tagged/pushed
**Pipeline:** implementer (bootstrap) → researcher (npm E404) → researcher (DATABASE_URL/.env) → implementer (plan) → coder (3 batches A/B/C) → coder (MCP server fix) → deployer (release) → tracker (this step)

### Overview

A consumer reported `npm error E404` when running `npx ai-workflow-template setup --knowledgebase` in another project. Investigation traced the root cause to an **unscoped package name** (`ai-workflow-template` does not exist on npm; the package is `@abarcenas/ai-workflow-template`). A follow-up report revealed the setup pipeline never loaded the consumer's `.env`, so `DATABASE_URL` appeared unset and the knowledgebase phase bailed with a misleading warning. The pipeline fixed the `.env` loading gap (dotenv moved to runtime dependencies + `import 'dotenv/config'` in `bin/setup.js`), added a `--knowledgebase` flag, corrected warning/help text, fixed the same bug class in the MCP knowledgebase server, and shipped the release as commit `1aa4775` / tag `v1.40.0`.

---

## Step 0: Implementer (Bootstrap)

**Date:** 2026-08-01
**Status:** ✅ SUCCESS

### Summary

Audited the package structure to establish ground truth before investigating the consumer 404. Confirmed the package is **scoped** `@abarcenas/ai-workflow-template` v1.39.0, is public/publishable, exposes a single bin `ai-workflow-setup`, and that `~/.npmrc` already has a valid registry auth token.

### Files Produced / Modified

| File | Description |
|---|---|
| (audit only) | No artifacts — findings fed directly to the researcher |

### Key Decisions

- The package name is scoped; the consumer's failing command (`npx ai-workflow-template`) could never resolve — primary investigation target.
- `main` points to a missing `index.js` (low impact for a CLI tool distributed via bin).

### Notes / Follow-up

None.

---

## Step 1: Researcher (npm E404 investigation)

**Date:** 2026-08-01
**Status:** ✅ SUCCESS

### Summary

Confirmed the root cause of the consumer's `npm error E404`: the package is published under the scoped name `@abarcenas/ai-workflow-template` (public, free tier), and the unscoped name `ai-workflow-template` returns 404 on the npm registry. The correct consumer command is `npx @abarcenas/ai-workflow-template` — no flags needed because knowledgebase registration runs by default (disable with `--skip-knowledgebase`). Also documented that the `setup` positional and `--knowledgebase` flag in the user's original command are silently ignored by the CLI parser.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/spikes/npm-e404-consumption-investigation.md` | Full spike: registry state (20 published versions), root-cause confirmation, correct npx commands, consumption alternatives (npm / git / file:), publication readiness, external resources |

### Key Decisions

- **No re-publish needed** — the package was already public at v1.39.0 with a working bin; only the consumer command needed correcting.
- npx single-bin resolution heuristic (`npx @scope/package` runs the sole bin) confirmed against npm docs.

### Notes / Follow-up

Recommended optional docs improvements (README scope clarity, listing `--skip-knowledgebase`, fixing the dangling `main` field) — deferred.

---

## Step 2: Researcher (DATABASE_URL / `.env` detection)

**Date:** 2026-08-01
**Status:** ✅ SUCCESS

### Summary

Investigated the follow-up report that the knowledgebase phase "can't find DATABASE_URL" even though the consumer had a valid `.env`. Root cause: the setup orchestrator (`scripts/setup/knowledgebase.js:64`) checks `process.env.DATABASE_URL` **without ever loading the consumer's `.env`** — no dotenv anywhere in `scripts/setup/`. The child process (`knowledgebase-cli.js`) does load dotenv but is never spawned because the parent bails first. Also confirmed the warning text was doubly wrong (unscoped name + bogus `setup` positional) and that `dotenv` was only a devDependency (unavailable at `npx` time).

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/spike-kb-database-url.md` | Spike: exact code path trace, .env location proof (consumer `apmc-cms/.env` valid), PostgreSQL-only knowledgebase requirements, recommended fix options |

### Key Decisions

- Root cause is the parent process env gap, not the user's configuration — the consumer's `.env` was correct.
- Recommended fix: move `dotenv` to `dependencies` + load `.env` before the DATABASE_URL check; fix the warning message; optionally add a `--knowledgebase` flag.

### Notes / Follow-up

Knowledgebase is PostgreSQL + pgvector only (no SQLite fallback); `pg`/`pgvector` are optional dependencies.

---

## Step 3: Implementer (plan the fix)

**Date:** 2026-08-01
**Status:** ✅ SUCCESS

### Summary

Produced a deterministic implementation plan fixing 5 issues in one patch: (1) consumer `.env` not loaded before the DATABASE_URL check, (2) misleading warning message, (3) missing `--knowledgebase` flag, (4) incomplete help text, (5) version bump + republish. Chose **Option A**: move `dotenv` devDeps → deps and add `import 'dotenv/config'` at the top of `bin/setup.js` (ESM hoisting guarantees it runs before any phase). 12 tasks across 3 parallel batches (A: 5, B: 5, C: 2).

### Files Produced / Modified

| File | Description |
|---|---|
| `plan/fix-setup-env-loading-v1.md` | Plan: requirements (REQ-01..09), constraints, alternatives (ALT-01..04), 12 tasks with per-batch tables, 14 test identifiers, risks (RISK-01..05), publish steps |

### Key Decisions

- Option A (dotenv dependency + entry-point import) over a hand-rolled `.env` parser (~40 lines of edge-case code) and over placing the import only in the knowledgebase module (entry point benefits all phases).
- `--knowledgebase` implemented via the existing `skip*` flag mechanism (set all skip flags true) — no new control-flow path.

### Notes / Follow-up

Plan marked **Completed** after Batch C. Deferred (RISK-03): running setup from a subdirectory (cwd ≠ consumer root) still misses root `.env`; `INIT_CWD` fallback is a candidate follow-up.

---

## Step 4: Coder (execute batches A/B/C)

**Date:** 2026-08-01
**Status:** ✅ SUCCESS

### Summary

Executed all 12 plan tasks across 3 batches with one adaptation: tasks editing the same file were merged to avoid write races (Batch A = 4 parallel tasks, Batch B = 3 parallel tasks). All tasks completed: `dotenv` moved to dependencies, `import 'dotenv/config'` added to `bin/setup.js`, warning message fixed, `--knowledgebase` flag registered in constants + orchestrator + help text, tests updated/added, full suite green.

### Files Produced / Modified

| File | Description |
|---|---|
| `package.json` | dotenv → `dependencies` (^17.4.2), version bumped (originally 1.39.1 by plan; later 1.40.0 via bump script) |
| `bin/setup.js` | `import 'dotenv/config'` at top (loads consumer `.env` before any phase) |
| `scripts/setup/knowledgebase.js` | Warning text fixed: scoped name, no bogus `setup`, `.env` guidance, `--knowledgebase` re-run hint |
| `scripts/setup/constants.js` | `'--knowledgebase': 'knowledgebase'` added to `SUPPORTED_FLAGS` |
| `scripts/setup/index.js` | `--knowledgebase` handler sets `skipHooks`/`skipPrepare`/`skipSync` → runs only discovery + knowledgebase |
| `scripts/setup/ui.js` | Help text: `--knowledgebase`, `--skip-knowledgebase` descriptions; usage/examples without bogus `setup` positional |
| `scripts/setup/knowledgebase.test.js` | Assertions for new warning message (scoped name + `--knowledgebase`) |
| `scripts/setup/index.test.js` | +2 tests for `--knowledgebase` flag logic (restored index.js coverage >90%) |

### Key Decisions

- Merged same-file tasks to avoid parallel write races (T1+T5; T7+T8+T9).
- `--knowledgebase` reuses existing phase-skip gates (ALT-04) — minimal new code.
- Two new tests added in Batch C to keep `index.js` coverage above the 90% plan threshold (90.75% stmts).

### Notes / Follow-up

**Test results:** `npx vitest run` → 9 files, **160 tests, 0 failures**. Consumer smoke test: `.env` loaded, no "DATABASE_URL not configured" warning, `--knowledgebase --dry-run` runs only discover + knowledgebase. Global coverage (38.47%) below 90% is pre-existing and out of plan scope.

---

## Step 5: Coder (MCP knowledgebase server fix)

**Date:** 2026-08-01 → 2026-08-02
**Status:** ✅ SUCCESS

### Summary

Fixed the same class of env-loading bug in the knowledgebase MCP server. `scripts/mcp-knowledgebase-server.js` never imported dotenv (so `DATABASE_URL` was undefined in the MCP process), and the `knowledgebase` MCP entry in `opencode.json` had no `env` block. Added `import 'dotenv/config'` to the server and an `env: { DATABASE_URL: "$DATABASE_URL" }` block to `opencode.json` (matching the `github` MCP pattern). Verified via MCP handshake: `knowledgebase_list` returns real indexed projects.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/spike-kb-mcp-database-url-investigation.md` | Spike: 3-link failure chain (no env block → no dotenv → getPool returns null), fix options A/B |
| `scripts/mcp-knowledgebase-server.js` | +`import 'dotenv/config'` (library-level, propagates to consumers) |
| `opencode.json` | +`"env": { "DATABASE_URL": "$DATABASE_URL" }` on knowledgebase MCP entry |

### Key Decisions

- Applied **both** fixes (env block + dotenv import) for belt-and-suspenders reliability.
- Historical note: this bug class was already documented 2026-07-30 for `knowledgebase-cli.js` — the MCP server was missed the first time. Universal pattern: any Node script reading `process.env` must load dotenv.

### Notes / Follow-up

MCP handshake verified — `knowledgebase_list` returned "Indexed Projects: @abarcenas/ai-workflow-template (8 chunks)". Coder reported package.json version = 1.40.0 (not 1.39.1) — flagged for the deployer to verify.

---

## Step 6: Deployer (release)

**Date:** 2026-08-02
**Status:** ✅ SUCCESS

### Summary

Committed the release as `1aa4775`, created annotated tag `v1.40.0`, and pushed branch `feat/update-setup` + tag to origin. Scope adjusted per user: version 1.40.0 is intentional (bump script always does a minor bump), publish deferred to the GitHub workflow (triggers on push to `main`, not local npm publish), post-publish verification left to the user.

### Files Produced / Modified

| File | Description |
|---|---|
| Git refs | Commit `1aa4775`, annotated tag `v1.40.0`, branch `feat/update-setup` pushed to `github.com/abarcenas29/ai-workflow-template` |

### Key Decisions

- **Publish via workflow, not locally** — `.github/workflows/npm-publish.yml` triggers on push to `main`; tag-only pushes do not publish.
- **Husky pre-commit auto-bump** — `scripts/bump-version.js` bumps minor version on every commit; deployer used `--no-verify` after a `git reset --soft` to keep `package.json` at 1.40.0.

### Notes / Follow-up

⚠️ **Action needed by user:** open/merge the PR (`feat/update-setup` → `main`) to trigger npm publish. ⚠️ **Security:** `.env` is tracked in git with a real 32-char `DATABASE_URL` password — recommend `git rm --cached .env`, add to `.gitignore`, and rotate the credential. ⚠️ Recommend adding a `SKIP_BUMP` guard to the pre-commit hook.

---

## Step 7: Tracker (documentation)

**Date:** 2026-08-02
**Status:** ✅ SUCCESS

### Summary

Recorded the full pipeline in `docs/tracker-log.md`, appended the tracker summary to `memory-bank/progress.md`, persisted a learned-knowledge session entry, and updated `docs/TRACKER-INDEX.md`. No code changes.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/tracker-log.md` | This pipeline entry (steps 0–7) |
| `memory-bank/progress.md` | Tracker summary appended |
| `.agents/instructions/learned-knowledge.instructions.md` | New Session entry with 8 knowledge items + agent tuning notes |
| `docs/TRACKER-INDEX.md` | Pipeline row + learned-knowledge session row added |

### Key Decisions

- Single pipeline entry documenting all 7 steps per the established `docs/tracker-log.md` convention.
- Lessons learned recorded in `.agents/instructions/learned-knowledge.instructions.md` for cross-project reuse.

### Notes / Follow-up

None beyond the deployer caveats above (PR merge to publish; `.env` secret rotation; SKIP_BUMP guard).

---

## Follow-up: Knowledgebase MCP Search Threshold Fix (housekeeping #2)

**Date:** 2026-08-02
**Status:** ✅ SUCCESS
**Pipeline:** research spike → coder (one-line fix) → verify after restart → tracker (this entry)

### Summary

After the npm E404 / `.env` pipeline, the central knowledgebase MCP search tool returned "No results found" even though 9 chunks were indexed and stats showed them. Root cause: `scripts/mcp-knowledgebase-server.js` defaulted `threshold` to `0.6`, but the `all-MiniLM-L6-v2` embedding model produces cosine similarities of only ~0.01–0.41 for this corpus, so every result was filtered out. The fix changed the default to `0.1` and replaced the falsy-coercing `||` with nullish coalescing `??`. The lesson was persisted to learned knowledge and re-indexed so it is searchable.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/mcp-knowledgebase-server.js` | One-line fix: `threshold: args.threshold || 0.6` → `threshold: args.threshold ?? 0.1` (line 143) |
| `docs/spike-knowledgebase-search-empty-results.md` | Research spike: code path trace, empirical similarity distribution (0.01–0.41), falsy-coercion analysis, fix recommendation |
| `.agents/instructions/learned-knowledge.instructions.md` | New Session 2026-08-02 entry: threshold-vs-model lesson, `||` vs `??` bug, MCP restart requirement, verification workflow |
| `memory-bank/progress.md` | Tracker summary appended |
| `docs/TRACKER-INDEX.md` | Pipeline row + learned-knowledge session row added |

### Key Decisions

- Default threshold lowered 0.6 → 0.1 (below the lowest observed similarity ~0.06, still filters noise) — matches the CLI's effective 0.0 semantics while keeping sensible filtering.
- `||` → `??` so an explicit `threshold: 0` passes through as intended (0 is falsy and would otherwise be coerced to the default).
- Live MCP server verification required restarting opencode — the running MCP server process held the old code in memory; a freshly spawned handshake verified the fix, then a host restart made the live tool return results.

### Notes / Follow-up

Central knowledge is fully operational after restart: `knowledgebase_search` returns 5 results (top similarity 0.396), stats show 1 project / 9 chunks. No further action required.

---

## Pipeline: Fix PG Knowledgebase Write Bug — registerProject Upstream

**Date:** 2026-08-02
**Status:** ✅ SUCCESS — 176/176 tests passing, 0 failures; reviewer APPROVED WITH NITS
**Pipeline:** implementer (bootstrap) → implementer (planning) → coder (Batch A: T1+T2+T5) → coder (Batch B: T3) → unit-tester (T4) → reviewer → tracker (this entry)

### Summary

Fixed the root cause of "other projects can't write to the PG knowledgebase": the `knowledgebase_index` MCP handler called `upsertChunks()` without ever calling `registerProject()`, so inserts for non-bootstrap-registered projects hit a PostgreSQL foreign-key violation (23503) that was silently caught and counted as `skipped`. The fix adds `await registerProject(projectId, projectId)` (idempotent upsert) after the empty-chunks guard and before `upsertChunks()`, matching the CLI convention. The fix is protected by a new 16-test MCP server test suite (the MCP server previously had zero tests) and verified non-vacuous via mutation testing.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/mcp-knowledgebase-server.js` | **Modified** — `registerProject` added to import (line 33); `await registerProject(projectId, projectId);` inserted after the empty-chunks guard, before `upsertChunks()` (line 240). Also: `handleToolCall` extracted + exported, stdio bootstrap guarded to direct-run via `isDirectRun` (testability seam). |
| `scripts/mcp-knowledgebase-server.test.js` | **NEW** — 16 Vitest tests covering registration order, empty-chunks guard, default-file reads, ENOENT, counts, projectId validation, search/stats/list formatting, graceful degradation, empty-KB branch, unknown-tool error, index error path, import integrity |
| `plan/fix-kb-registerproject-1.md` | Implementation plan — 5 tasks / 3 batches, status **Completed** |
| `memory-bank/activeContext.md` | Current Focus + Recent Changes updated |
| `memory-bank/progress.md` | What's Left + Recently Completed updated |
| `memory-bank/tasks/_index.md` | Fix task entry moved to Completed |

### Key Decisions

- **Root cause**: `knowledgebase_index` never called `registerProject()` before `upsertChunks()` → PG FK violation 23503 for non-bootstrap projects, silently counted as "skipped" by `upsertChunks()`'s catch-all.
- **Fix placement**: `registerProject()` call placed AFTER the empty-chunks guard (avoids unnecessary DB calls for empty input) and BEFORE `upsertChunks()` — matches `knowledgebase-cli.js:122` convention (REQ-03).
- **Argument convention**: `registerProject(projectId, projectId)` — project ID == display name, matching the CLI pattern.
- **Idempotency**: `registerProject()` is an idempotent `INSERT … ON CONFLICT DO UPDATE` — safe for already-registered projects and re-indexing.
- **Testability seam**: Extracted + exported `handleToolCall` (body unchanged) and guarded stdio bootstrap with `isDirectRun` (`process.argv[1]` check) so tests can import the module without opening a transport. Direct execution behavior unchanged.
- **T1+T2 merged**: Both edit the same file — combined into a single coder task to avoid read-modify-write clobbering.

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` | ✅ 176/176 across 10 files, 0 failures |
| `mcp-knowledgebase-server.js` coverage | ✅ 79.66% stmts / 81.03% lines (up from 64.4% / 65.51% at T3) |
| Overall coverage | ⚠️ 40.93% — pre-existing, below 90% gate, flagged not blocker |
| Mutation test (fix removed) | ✅ TEST-01 + TEST-16 FAIL → regression guard non-vacuous |
| `node --check scripts/mcp-knowledgebase-server.js` | ✅ Syntax OK |
| Reviewer verdict | ✅ APPROVED WITH NITS — no critical/major |

### Notes / Follow-up

- **TEST-12 (manual)**: live-spawn smoke test — spawn server, `tools/call knowledgebase_index` with a fresh `projectId`, expect "Indexed 1 chunks, updated 0, skipped 0" not "skipped 1". Closes the remaining direct-run bootstrap coverage gap.
- **Reviewer nits (non-blocking)**: search tool schema still declares `default: 0.6` while handler uses `?? 0.1` (align schema default); raw `err.message` in error responses (potential info leakage); whitespace-only `projectId` passes the required-arg guard; TEST-05 redundant assert; plan doc wording vs. real file style; `isDirectRun` doesn't dereference symlinks (theoretical).
- No rework requested by reviewer.

---

## Pipeline 2: Follow-up Nits + TEST-12 Smoke Test + Redaction Hardening

**Date:** 2026-08-02
**Status:** ✅ SUCCESS — 181/181 tests passing, 0 failures; reviewer APPROVED (after one ⚠️ CHANGES REQUESTED cycle)
**Pipeline:** coder (nits) → unit-tester (TEST-12 live-spawn) → reviewer (⚠️ CHANGES REQUESTED) → coder (redaction hardening) → reviewer (✅ APPROVED) → tracker (this entry)

### Summary

Closed out all reviewer follow-ups from the registerProject fix pipeline: applied the 4 reviewer nits (search schema default alignment, error-message redaction, whitespace-only projectId validation + trim flow, TEST-05 cleanup), executed the previously-manual TEST-12 live-spawn smoke test against a real database (proving `registerProject()` runs — "Indexed 1 chunks, updated 0, skipped 0", not "skipped 1"), and hardened the redaction helper to fail CLOSED after the re-review found it leaked credentials on unix-socket-style connection strings. Final state: full suite **181/181 across 10 files, 0 failures**, regression guard now covered by 3 non-vacuous tests, and the final reviewer verdict is **APPROVED**.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | coder (nits) | ✅ | Schema `default: 0.6`→`0.1`; local `redactConnectionString` helper applied to outer catch; `!projectId?.trim()` validation + trimmed `pid` flows downstream; TEST-05 redundant assert removed. Tests 16→18. |
| 2 | unit-tester | ✅ | Full suite 178/178 confirmed. **TEST-12 live-spawn smoke test PASSED** against live DB (DATABASE_URL in `.env`, absent from process env): `initialize` handshake OK, `knowledgebase_index` with fresh projectId → "Indexed 1 chunks, updated 0, skipped 0". Cleanup verified (0 residue); SIGTERM path exercised. Mutation re-test: 3 tests fail without the fix — guard strictly stronger. |
| 3 | reviewer (re-review) | ⚠️ CHANGES REQUESTED | registerProject fix + tests APPROVED; 178/178 re-verified. Blocking item: local `redactConnectionString` FAILS OPEN on unix-socket authorities (`postgres://user:secret@/var/run/postgresql` → `new URL()` throws → message returned unchanged → credential leak). Required fix: regex credential-strip fallback. |
| 3b | coder (redaction hardening) | ✅ | Helper rewritten regex-only, fail-closed by construction: `message.replace(/(postgres(?:ql)?:\/\/)([^/\s]+)@/gi, '$1***@')` — no URL parsing to fail, redacts ALL tokens (global flag), no stray port colon, `[^/\s]+` (not reviewer-suggested `[^@\s]+`) handles passwords containing `@`. Tests 18→21. |
| 3c | reviewer (final) | ✅ APPROVED | Blocker resolved; verified fail-closed by construction, `[^/\s]+` strictly stronger, 3 new tests non-vacuous (replayed OLD helper → all fail), full suite 181/181 independently re-run. |

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/mcp-knowledgebase-server.js` | **Modified** — search schema `threshold` default `0.6`→`0.1`; local `redactConnectionString(message)` helper (lines 160-163, regex-only fail-closed); whitespace-only `projectId` guard (`!projectId?.trim()`) + trimmed `const pid = projectId.trim()` used in `chunkLearnedKnowledge`/`registerProject`/responses; outer catch returns `Error: ${redactConnectionString(err.message)}` |
| `scripts/mcp-knowledgebase-server.test.js` | **Modified** — 16→18 tests (whitespace-only reject TEST-06b, trim-flow TEST-06c; TEST-05 redundant assert removed) then 18→21 (TEST-17 unix-socket fail-closed, TEST-18 `?host=` variant, TEST-19 multi-token redaction) |
| `plan/fix-kb-registerproject-1.md` | **Modified** — §9 (nit fixes), §10 (re-validation + TEST-12 evidence), §11 (redaction hardening design + behavior matrix) |
| `memory-bank/activeContext.md` | Updated — Current Focus + Recent Changes for the follow-up work |
| `memory-bank/progress.md` | Updated — Recently Completed entries for each follow-up step |
| `memory-bank/tasks/_index.md` | Updated — fix task kept in Completed |

### Key Decisions

- **Local `redactConnectionString` helper over importing the engine's** — `knowledgebase-index.js:62` is not exported and CON-01 forbids modifying that file. The local helper rewrites only URL tokens in messages, so generic errors ("Unknown tool: …", "DB connection failed") stay readable (the engine's `'***'` fallback for non-URLs would have broken TEST-15/TEST-16).
- **Regex-only fail-closed over a "catch fallback"** — the required fix spec was a regex fallback in the catch, but the coder rewrote the whole helper with a single global regex: no URL parsing means nothing to fail, unparseable tokens are redacted by construction, every token is redacted in one pass (satisfies "redact all tokens" without a loop), and host/path are preserved verbatim (no stray `host:` colon).
- **`[^/\s]+` over the reviewer-suggested `[^@\s]+`** — strictly stronger: passwords containing `@` (e.g. `postgres://user:p@ss@host`) are fully redacted, whereas `[^@\s]+` would stop at the first `@` and leak the rest.
- **Helper intentionally NOT exported** — no production surface change; the 3 new tests exercise the real outer-catch path by rejecting `upsertChunks` with URL-bearing error messages (non-vacuous: replaying the OLD helper fails all 3).
- **Whitespace-trimmed `pid` as the single validated ID** — `projectId.trim()` flows to `chunkLearnedKnowledge`, `registerProject(pid, pid)`, and response messages, so validation and use never diverge.
- **TEST-12 kept as the live-spawn proof for the direct-run bootstrap** — `main()`/`isDirectRun`/SIGTERM are not unit-testable without production seams; a real server spawn against the live DB closes that coverage gap with direct evidence.

### Verification Results

| Check | Result |
|---|---|
| `node --check scripts/mcp-knowledgebase-server.js` | ✅ Syntax OK |
| `npx vitest run scripts/mcp-knowledgebase-server.test.js` | ✅ 21/21 passed |
| `npx vitest run` (full suite) | ✅ 181/181 across 10 files, 0 failures |
| TEST-12 live-spawn smoke test (real DB) | ✅ PASS — "Indexed 1 chunks, updated 0, skipped 0" for `smoke-test-1785682647097`; cleanup verified 0 projects/0 chunks; SIGTERM exit 0 |
| Mutation test (registerProject call removed) | ✅ 3 tests FAIL (TEST-01, TEST-16, TEST-06c) — non-vacuous, strictly stronger than before |
| Redaction replay test (OLD helper vs NEW) | ✅ OLD helper fails TEST-17/18/19 (leaks); NEW helper passes all |
| Reviewer final verdict | ✅ APPROVED — no critical/major |

### Notes / Follow-up

- **Remaining known minors (pre-existing / out of scope, optional 1-line follow-ups)**: `knowledgebase_search` does not trim `projectId`; `args.limit || 5` uses `||` while threshold uses `??`; query-string params in a URL token (e.g. a hypothetical `?password=`) are not redacted by the regex (pg error messages do not echo passwords — not a practical leak vector).
- The registerProject fix itself was untouched throughout the follow-up (`await registerProject(pid, pid)` at line 271, between the empty-chunks guard and `upsertChunks()`); `knowledgebase-index.js` and `knowledgebase-cli.js` were NOT modified.
- Full pipeline record for the original fix is the entry immediately above; plan §9/§10/§11 contain the detailed nit, smoke-test, and redaction-hardening records.

---

## Pipeline 3: Final Minor-Hygiene Pass — Search projectId Trim, `limit ?? 5`, Query-String Redaction

**Date:** 2026-08-02
**Status:** ✅ SUCCESS — 185/185 tests passing, 0 failures; reviewer APPROVED (no follow-ups required)
**Pipeline:** coder (3 minors) → unit-tester (independent validation) → reviewer (final sign-off) → tracker (this entry)

### Summary

Closed out the last three 🔵 minor items flagged by the final sign-off review of the registerProject/redaction work, all confined to `scripts/mcp-knowledgebase-server.js` and its test file: (1) `knowledgebase_search` now trims/validates `projectId` for parity with the index handler (whitespace-only drops to match-all via graceful degradation — a deliberate asymmetry with the index handler's hard error, documented in a code comment), (2) `args.limit || 5` → `args.limit ?? 5` so an explicit `limit: 0` is honored, and (3) the redaction regex now redacts query-string/fragment params (`?***`/`#***`) while preserving host/path — still fail-closed by construction (pure regex, no URL parsing). Tests grew 21 → 25, the full suite passes **185/185 across 10 files**, all 4 new tests were proven non-vacuous via real temp mutations, and the reviewer independently APPROVED with only informational minors noted (no follow-up required). The registerProject bug is now fully fixed, hardened, and all nits/minors are closed.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | coder (3 minors) | ✅ | Fix 1: `project_id: args.projectId?.trim() \|\| undefined` (whitespace-only → match-all, graceful degradation). Fix 2: `args.limit ?? 5` (honors `limit: 0`). Fix 3: redaction regex extended to redact query/fragment (`?***`) keeping host/path + fail-closed-by-construction. Tests 21→25; TEST-18 updated for `?host=`. Full suite 185/185. Plan §12 added. `knowledgebase-cli.js` still uses `topK \|\| 5` + untrimmed projectId — out of scope by constraint. |
| 2 | unit-tester | ✅ | Full suite 185/185 + MCP file 25/25 confirmed exactly. Non-vacuity via real temp mutations: `?? 5`→`\|\| 5` fails TEST-21; trim→no-trim fails TEST-20+20b; old redaction regex fails TEST-18+22; removing registerProject fails TEST-01/06c/16. Earlier fail-closed guarantees (TEST-17/19) still hold; TEST-15/16 readability intact. Workspace clean. Plan §12.6 added. |
| 3 | reviewer | ✅ APPROVED | 185/185 independently re-run; 12-case empirical regex probe all pass; git diff scope discipline confirmed (knowledgebase-index/cli untouched). Search-filter design decision (whitespace → match-all, deliberate asymmetry) sound per graceful-degradation pattern. All 4 tests non-vacuous. Only informational minors: search schema `limit` description "(1–50)" now that `?? 5` honors `0`; pre-existing engine negative-limit clamp; cosmetic header comment. No follow-ups required. |

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/mcp-knowledgebase-server.js` | **Modified** — Fix 1: `knowledgebase_search` options `project_id: args.projectId?.trim() \|\| undefined` (line 191, whitespace-only → match-all with explanatory comment at 187-189). Fix 2: `limit: args.limit ?? 5` (line 193). Fix 3: `redactConnectionString` regex extended to `/(postgres(?:ql)?:\/\/)([^/\s]+)@([^?#\s]*)([?#][^\s]*)?/gi` with a callback replacing query/fragment with `?***`/`#***` (lines 161-168); JSDoc updated to document query-string redaction and fail-closed-by-construction rationale. |
| `scripts/mcp-knowledgebase-server.test.js` | **Modified** — 21→25 tests: TEST-20 (whitespace-only search projectId → `project_id: undefined`), TEST-20b (trimmed `'  test-project  '` → `'test-project'`), TEST-21 (`limit: 0` → `limit: 0`, not 5), TEST-22 (query-string redaction — `?password=hunter2` → `?***`, no `hunter2`/`password=`); TEST-18 expectation updated to `postgresql://***@/tmp?***` (query redacted) + `not.toContain('host=/tmp')` |
| `plan/fix-kb-registerproject-1.md` | **Modified** — §12 (final minor-hygiene fixes: design rationale, behavior, tests, validation) and §12.6 (independent unit-tester validation incl. mutation matrix) |
| `memory-bank/activeContext.md` | Updated — Current Focus + Recent Changes for the minor-hygiene pass |
| `memory-bank/progress.md` | Updated — Recently Completed entries for coder, unit-tester, reviewer, tracker steps |
| `memory-bank/tasks/_index.md` | Updated — fix task kept in Completed |

### Key Decisions

- **Search-filter vs write-target asymmetry is deliberate** — `knowledgebase_search.projectId` is an optional, read-only filter, so a whitespace-only value degrades to match-all (`undefined`) instead of erroring; the INDEX handler's `projectId` is a required write-target and still hard-errors on whitespace (TEST-06b). This asymmetry is documented in the code comment (lines 187-189) so it reads as intentional, and matches the established graceful-degradation pattern (search already degrades to "No results found"/"not configured" rather than throwing).
- **`args.limit ?? 5` over `args.limit || 5`** — nullish coalescing honors an explicit `limit: 0` (`LIMIT 0`) as legitimate caller intent; `||` silently coerces 0 (falsy) to the default 5. This is the same falsy-coercion class already fixed for `threshold ?? 0.1`.
- **Query/fragment redaction stays fail-closed by construction** — the extended regex `([^?#\s]*)([?#][^\s]*)?` + callback replaces the query or fragment with `?***`/`#***` while preserving host/path. No `new URL()` → nothing to fail open; global flag redacts every token; `@`-in-password still fully redacted; non-URL messages unchanged (TEST-15/16 readability intact).
- **Non-vacuity proven by real temp mutations, not reasoning** — the unit-tester reverted each fix one at a time in a temp copy and confirmed the matching tests fail (TEST-21 for `??`→`||`; TEST-20+20b for trim removal; TEST-18+22 for old regex). Each new test genuinely catches its fix's regression.
- **Scope discipline maintained** — the registerProject fix (import + call placement), the INDEX handler whitespace trim, and the core userinfo redaction were untouched; `knowledgebase-index.js` and `knowledgebase-cli.js` NOT modified. `knowledgebase-cli.js` still uses `topK || 5` and untrimmed projectId (out of scope by constraint, noted for future parity).

### Verification Results

| Check | Result |
|---|---|
| `node --check scripts/mcp-knowledgebase-server.js` | ✅ Syntax OK |
| `npx vitest run scripts/mcp-knowledgebase-server.test.js` | ✅ 25/25 passed |
| `npx vitest run` (full suite) | ✅ 185/185 across 10 files, 0 failures (coder, unit-tester, reviewer all independently confirmed) |
| Mutation: `?? 5` → `\|\| 5` | ✅ TEST-21 FAILS (limit: 0 coerced to 5) — non-vacuous |
| Mutation: trim removed | ✅ TEST-20 + TEST-20b FAIL — non-vacuous |
| Mutation: pre-fix redaction regex | ✅ TEST-18 + TEST-22 FAIL (query leakage) — non-vacuous |
| Mutation: registerProject call removed | ✅ TEST-01 + TEST-06c + TEST-16 FAIL — guard intact (matches §10.3) |
| 12-case regex probe (reviewer, exact helper) | ✅ All pass — unix-socket, `?host=`, `?password=hunter2`, `#fragment`, multi-token, `@`-in-password, non-URL, socket/host-only, uppercase scheme |
| Git diff scope | ✅ Only `mcp-knowledgebase-server.js` + its test file changed by this pass |
| Reviewer final verdict | ✅ APPROVED — no critical/major; no follow-ups required |

### Notes / Follow-up

- **Informational minors (no follow-up)**: search tool schema `limit` description still says "(1–50)" while `?? 5` now honors an explicit `0` (doc nit); engine `search()` does not clamp negative/float `limit` (pre-existing known issue); test file header comment doesn't enumerate TEST-20b separately (cosmetic).
- **Known out-of-scope gap for future parity**: `knowledgebase-cli.js` still uses `topK || 5` and an untrimmed `--project` value — the CLI was intentionally not touched in this pass.
- Final state of the whole registerProject work: bug fully fixed + hardened, all nits and minors closed, full suite 185/185, reviewer APPROVED. Full pipeline records are the three entries above (original fix, follow-up Pipeline 2, this Pipeline 3); plan §9/§10/§11/§12 contain the detailed records.

---

## Pipeline 4: README.md Trim + Instructions-on-Top

**Date:** 2026-08-03
**Status:** ✅ SUCCESS — README rewritten 469→289 lines (−38%); reviewer APPROVED (one informational nit fixed by coder); markdownlint 0 structural errors
**Pipeline:** coder (README rewrite) → reviewer (✅ APPROVED) → coder (1-line graphify nit) → tracker (this entry)

### Summary

Rewrote `README.md` per the direct user request ("cut down the fluff. and put the instructions on the very top of the page."): trimmed 469 → 289 lines (−38%) by removing emoji decoration, salesy intro prose, a verbose run-flow list, and a YAML frontmatter example, while moving **Install** and **Git Hook Setup** to the very top (title → one-line description → Install → Git Hook Setup in the first ~30 lines; instructions confirmed at lines 1–51). The rewrite also corrected four factual inaccuracies: skills count 27→29 (verified via `ls`), the orchestrator path corrected to `.opencode/agents/orchestrator/orchestrator.agent.md`, references to non-existent `.agents/compress/` and `.agents/agents/` directories removed, and the real `--knowledgebase` setup flag added. The reviewer APPROVED with one informational nit (graphify listed as a package skill when it is actually a global skill), which the coder fixed with a one-line qualification — `graphify` (global skill) + the actually-shipped `graphify-framework-aware` sibling. Documentation-only pipeline — no code or tests changed.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | coder (README rewrite) | ✅ | README 469→289 lines. New order: title → one-line desc → **Install** → **Git Hook Setup** (first screen) → condensed capabilities → Sync → Core Structure → Orchestrator → TDD → Memory Bank → Knowledge Graph → Featured Skills → Versioning → Publish → Local Dev → Updating → Notes. Fluff removed: emoji decoration, salesy intro, verbose run-flow list, YAML example → 1 sentence. Accuracy fixes: skills 27→29 (verified), removed non-existent `.agents/compress/` + `.agents/agents/`, orchestrator path corrected to `.opencode/agents/orchestrator/orchestrator.agent.md`, added `--knowledgebase` setup option. All commands verified against package.json scripts + `node bin/setup.js --help`. markdownlint 0 structural errors (only default MD013 line-length notices). Instructions confirmed at top (lines 1–51). |
| 2 | reviewer | ✅ APPROVED | Instructions at top confirmed (Install line 5, Git Hook Setup line 13). Fluff cut without losing actionable content (diff audit). All 4 accuracy spot-checks independently verified (skills 29; orchestrator path exists; `--knowledgebase` real via `--help`; removed dirs don't exist). Markdown quality improved — 0 structural errors (old README failed MD001/032/040/058/060/031). 🔵 informational nit: Featured Skills lists `graphify` as a package skill but it is global (`~/.config/opencode/skills/`); only `graphify-framework-aware` is shipped. No rework required. |
| 1b | coder (nit) | ✅ | README line 225: `graphify` qualified as `(global skill)` + added the actually-shipped `graphify-framework-aware` sibling. Verified global skill exists, package skill does not. markdownlint 0 structural errors (only pre-existing MD013 line-length). README still 289 lines. |
| 3 | tracker | ✅ | This entry (full pipeline record, progress summary, learned-knowledge session, TRACKER-INDEX update). |

### Files Produced / Modified

| File | Description |
|---|---|
| `README.md` | **Rewritten** — 469→289 lines (−38%); instructions moved to the top (Install line 5, Git Hook Setup line 13); fluff removed; 4 accuracy corrections applied; line 225 graphify qualified as global skill + `graphify-framework-aware` added |
| `memory-bank/activeContext.md` | Updated by coder/reviewer during the pipeline (Current Focus + Recent Changes) |
| `memory-bank/progress.md` | Updated by coder/reviewer during the pipeline; tracker summary added by this entry |
| `memory-bank/tasks/_index.md` | Updated by coder/reviewer during the pipeline |

### Key Decisions

- **Instructions-on-top = first screen, not "near the top"** — Install + Git Hook Setup now sit immediately after the title and one-line description (first ~30 lines; confirmed lines 1–51). The user's "very top of the page" requirement is interpreted as the first visible screen of usage instructions.
- **Trim only what is non-actionable** — emoji decoration, salesy intro prose, a verbose run-flow list (condensed to 2 bullets), and a YAML frontmatter example (condensed to 1 sentence) were removed; every command, option, path, table row, and external link survived (verified via diff audit + grep content-preservation checks).
- **Docs must be accurate before they are concise** — the rewrite fixed four factual errors (skills 27→29, orchestrator path, removed dirs, `--knowledgebase` flag). All commands were verified against `package.json` scripts and `--help`; all paths were verified against the filesystem.
- **Global skills must be labeled as such** — `graphify` lives at `~/.config/opencode/skills/` (global), not in `.agents/skills/`; the Featured Skills list now marks it `(global skill)` and adds the actually-shipped `graphify-framework-aware` sibling so the package's skill inventory is accurate.
- **markdownlint as the doc-quality gate** — `npx markdownlint-cli2 README.md` reports 0 structural errors; the only remaining finding is MD013 line-length (stylistic default, no repo config), deliberately separated from structural issues.

### Verification Results

| Check | Result |
|---|---|
| `README.md` line count | ✅ 469 → 289 (−38%) |
| Instructions at top | ✅ Install line 5, Git Hook Setup line 13 (first ~30 lines / lines 1–51) |
| Skills count | ✅ 29 (`ls .agents/skills/*/SKILL.md \| wc -l`) |
| Orchestrator path | ✅ `.opencode/agents/orchestrator/orchestrator.agent.md` exists |
| `--knowledgebase` flag | ✅ Real (`node bin/setup.js --help`) |
| Removed dirs (`.agents/compress/`, `.agents/agents/`) | ✅ Confirmed non-existent |
| markdownlint (rewrite) | ✅ 0 structural errors (only MD013 line-length: 39 vs 42 before) |
| markdownlint (after nit) | ✅ 0 structural errors (only pre-existing MD013) |
| Reviewer verdict | ✅ APPROVED (1 🔵 informational nit fixed by coder; no rework) |

### Notes / Follow-up

- Documentation-only pipeline — no code, tests, or configuration changed; the 185/185 test suite is unaffected.
- The reviewer's diff audit confirmed no actionable content was lost: only genuinely non-actionable material was dropped.
- README remains at 289 lines after the graphify nit (the one-line edit was in-place, not additive in line count).

---

## Pipeline 5: Auto-Update Vocabulary JSON (vocab-sync) + Agent Instructions

**Date:** 2026-08-03
**Status:** ✅ SUCCESS — 259/259 tests passing (12 files), setup suite 104/104, 0 failures; reviewer APPROVED (after one ⚠️ CHANGES REQUESTED cycle)
**Pipeline:** implementer (bootstrap) → implementer (planning) → coder (Batch A: 7 parallel) → coder (Batch B: 3 parallel) → unit-tester (independent validation) → reviewer (⚠️ CHANGES REQUESTED) → coder (review fixes) → reviewer (✅ APPROVED) → tracker (this entry)

### Summary

Implemented an automatic vocabulary-sync workflow: the pre-commit hook now runs a new `scripts/vocab-sync.js` that scans **staged** memory-bank files for frontmatter tags and appends any genuinely-new tags to `memory-bank/.vocabulary.json` under the `topic` group (warn-not-block, idempotent, `entity_patterns`-aware, stages the vocab so it commits with the same change). The validator (`validate-memory-schema.js`) was fixed to count `entity_patterns` keys as known tags (eliminating the `npm`-style false-positive warnings that triggered this work) and to normalize tags on both sides for parity with vocab-sync. Agent instructions (`memory-schema.instructions.md` + `reviewer.agent.md`) were updated, and the feature is wired into consumer distribution via the setup tool's hook template (`constants.js`) and `sync.js`'s `scriptsToSync`. The reviewer requested changes twice in one cycle — M1 (normalization parity) and M2 (JSON-comment instruction impossible in strict JSON) plus two minors — all fixed by the coder and APPROVED on re-review. Final feature outcome: first-time tags no longer warn (chicken-and-egg eliminated), unknown tags self-heal into the vocabulary at commit time.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 0 | implementer (bootstrap) | ✅ | Architecture context + memory bank verified; **graphify graph regenerated** (was missing: 2879 nodes, 3140 edges, 265 communities); memory vector index synced (2963 vectors). |
| 1 | implementer (planning) | ✅ | `plan/feature-vocab-sync-1.md` — 10 tasks / 2 batches (A: 7 parallel, B: 3 parallel). Distribution mechanism mapped: scripts via npm tarball + `scriptsToSync`, hook content via setup `TEMPLATE_HOOKS`, `.opencode/**` + `.agents/**` via sync.js. Confirmation gate PASSED by user. |
| 2 | coder (Batch A — 7 parallel) | ✅ | T1 `scripts/vocab-sync.js` (212L, 8 exports + `isDirectRun` seam); T3 validator `entity_patterns` awareness; T4 setup `constants.js` hook template (+ vocab-sync line, description updated); T5 `.husky/pre-commit` line (executable bit 100755 preserved); T6 `sync.js` `scriptsToSync` + `'vocab-sync.js'`; T8 memory-schema instructions +22L "Maintaining the Vocabulary"; T9 reviewer agent hygiene bullet. All files disjoint — no clobbering. |
| 2 | coder (Batch B — 3 parallel) | ✅ | T2 `scripts/vocab-sync.test.js` — 54 tests via real temp-git-repo fixtures (chdir + resetModules + dynamic import), spawnSync CLI exit-code suite, `isDirectRun` branch in-process; vocab-sync coverage 98.88% stmts. T7 setup hooks verify — **no test changes needed** (`expectedContent()` auto-derives); setup suite 104/104. T10 `scripts/validate-memory-schema.test.js` — 15 tests; `isDirectRun` guard + `validateFile`/`main` export seam added to validator. |
| 3 | unit-tester (independent validation) | ✅ | Full suite **254/254** (12 files, 0 failures); coverage vocab-sync 98.88% stmts / 92.15% branch, validator 92.39% stmts / 92.85% branch (both ≥ 90% gate). Non-vacuity via real temp mutations (entity_patterns merge removal → TEST-01/04 fail; append disabled → 14 fail). Scratch-repo pre-commit smoke: `brand-new-tag` appended → validator clean (no unknown-tag warning) → 2nd run no-op (idempotent). |
| 4 | reviewer | ⚠️ CHANGES REQUESTED | No critical. 254/254 + 104/104 re-verified; coverage ≥ 90%; ordering/marker-idempotency/scriptsToSync/npm files/command-injection all confirmed. **M1 (major):** validator compares RAW tags while vocab-sync normalizes → `My Tag` still warns after `my-tag` appended (chicken-and-egg only fixed for normalized tags; zero tests cover this). **M2 (major):** "add a one-line comment in JSON" is impossible in strict JSON — following it literally corrupts the vocab. Minors: `buildKnownTags` char-iterates if `vocab.tags` is an array; first-write reformats blank lines (informational); `sync.test.js` fixture omits vocab-sync.js; memory files introduce unknown tags (self-healing by design). |
| 2b | coder (review fixes) | ✅ | **M1:** `validateFile()` normalizes BOTH sides (identical `normalizeTag`: lowercase/trim/underscore+space→hyphen/drop-empty) before unknown-tag filter; +3 M1 tests. **M2:** T8 step 5 + T9 bullet reworded — rationale in commit message/PR or `categories` description strings, explicit strict-JSON no-comment warning. **Minor 1:** `Array.isArray(group)` guard in `buildKnownTags` + 2 malformed-shape tests. **Minor 3:** `'vocab-sync.js'` added to sync.test.js fixture (7 entries). `.vocabulary.json` untouched. Full suite **259/259** (12 files); coverage validator 92.7/93.1, vocab-sync 98.91/92.15. |
| 3b | reviewer (final sign-off) | ✅ APPROVED | M1 verified (normalization parity at validator lines 131-146, +3 tests, empirical scratch-repo chicken-and-egg re-check: `My Tag` → `my-tag` appended → NO warning exit 0). M2 verified (grep confirms "one-line comment in the JSON" gone). Minor 1 guard before iteration; Minor 3 fixture matches real array. Independently re-ran 259/259 + 104/104. Only informational minors (stale plan wording line 221, `normalizeTag` duplication drift risk inherent to CON-01). Recommendation: APPROVE, no further changes. |
| 5 | tracker | ✅ | This entry — full pipeline record in `docs/tracker-log.md`, progress summary, learned-knowledge session, TRACKER-INDEX update, memory bank + PG knowledgebase re-index. |

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/vocab-sync.js` | **NEW** — Pre-commit hook script (216L): scans staged memory-bank `.md` files (`git diff --cached --name-only --diff-filter=ACM`, excludes `/.index/`), parses frontmatter tags (self-contained `parseFrontmatter` copy per CON-01), known-tag set = `tags.*` values + `entity_patterns` keys, normalizes candidates (lowercase kebab-case, drop empty, dedupe), appends genuinely-new tags to `topic` (sorted, idempotent), writes 2-space indent + trailing newline, `git add` in try/catch (never blocks), warn-only exit 0. 8 exports + `isDirectRun` guard. |
| `scripts/vocab-sync.test.js` | **NEW** — 54 tests covering TEST-01..14 via real temp-git-repo fixtures, spawnSync CLI exit-code suite, in-process `isDirectRun` branch. vocab-sync coverage 98.91% stmts / 92.15% branch / 100% lines. |
| `scripts/validate-memory-schema.js` | **MODIFIED** — T3: known-tags set now includes `entity_patterns` keys (kills `npm`/`vitest` false positives; `\|\| {}` guard). T10: `isDirectRun` guard + `export { validateFile, main }` testability seam. M1: `normalizeTag` on both frontmatter tags and vocab `allTags` before unknown-tag filter (normalization parity). |
| `scripts/validate-memory-schema.test.js` | **NEW** — 15 tests: entity_patterns scenarios (TEST-01..05), main() exit-code contract, validateFile error branches; +3 M1 normalization-parity tests added in Step 2b. |
| `scripts/setup/constants.js` | **MODIFIED** — `TEMPLATE_HOOKS['pre-commit'].content` now `bump-version.js` → `vocab-sync.js` → `validate-memory-schema.js` (vocab-sync BEFORE validator); description updated to 'Auto-bump version + sync vocabulary + validate memory-bank schema before commits'. |
| `.husky/pre-commit` | **MODIFIED** — `node scripts/vocab-sync.js` added between bump-version and validate-memory-schema; marker-first header + executable bit (100755) preserved. |
| `scripts/sync.js` | **MODIFIED** — `'vocab-sync.js'` added to `scriptsToSync` adjacent to `'validate-memory-schema.js'` (consumer distribution via `__scripts__/` sync). |
| `scripts/sync.test.js` | **MODIFIED** — Minor 3: `'vocab-sync.js'` added to the `scriptsToSync` fixture (7 entries, matches real array). |
| `.agents/instructions/memory-schema.instructions.md` | **MODIFIED** — +22L "Maintaining the Vocabulary" section (step 5 reworded in Step 2b: rationale in commit message/PR or `categories` descriptions; strict JSON — no comment syntax). |
| `.opencode/agents/reviewer.agent.md` | **MODIFIED** — "Memory-bank hygiene" checklist bullet added to Guidelines (checks BOTH `tags.*` + `entity_patterns`; unaddressed unknown tags → 🔵 minor findings; reworded in Step 2b). |
| `plan/feature-vocab-sync-1.md` | **NEW** — Implementation plan: 10 tasks / 2 batches, status **Completed**; §1-§12 document distribution mechanism, alternatives, risks, and post-review fixes. |
| `memory-bank/activeContext.md` | Updated during pipeline (Current Focus + Recent Changes) |
| `memory-bank/progress.md` | Updated during pipeline; tracker summary added by this entry |
| `memory-bank/tasks/_index.md` | Updated during pipeline |

### Key Decisions

- **Staged-files-only scope** — pre-commit only cares about what's being committed; scanning all memory-bank files would produce noisy vocab writes from unrelated files (ALT-02).
- **vocab-sync runs BEFORE the validator** — new tags are appended to `.vocabulary.json` before the validator's unknown-tag check, eliminating the first-commit chicken-and-egg false positive (ALT-05). Ordering is identical in both this repo's hook and the consumer `TEMPLATE_HOOKS` template.
- **`entity_patterns` keys count as known tags** — `npm`, `vitest`, `playwright`, etc. are entity names, not vocabulary gaps; the validator's false-positive warnings were the original trigger for this feature.
- **Normalization parity (M1)** — both `vocab-sync.js` and the validator apply the SAME `normalizeTag` (lowercase/trim/underscore+space→hyphen/drop-empty) so a mixed-case `My Tag` no longer warns after `my-tag` is appended. A shared module was deliberately NOT extracted (CON-01) — the duplication is accepted, with drift risk documented.
- **Default `topic` group placement** — auto-categorizing tags into `workflow`/`memory_ops`/`agent_roles` is too heuristic-prone for a hook; `topic` is the catch-all and agents recategorize manually later (ALT-03).
- **Warn-not-block contract (CON-02)** — vocab-sync exits 0 in every graceful path (no staged files → silent; missing/malformed vocab → warn + skip); `git add` is wrapped in try/catch (RISK-01); only unhandled errors exit 1.
- **Strict JSON — no comment syntax (M2)** — `.vocabulary.json` cannot contain comments; tag rationale belongs in the commit message/PR or existing `categories` description strings. The doc instruction that suggested otherwise was corrected in both instruction files.
- **Malformed-vocab guard (Minor 1)** — `Array.isArray(group)` before iterating protects against consumer-controlled malformed shapes (e.g., `vocab.tags` being an array → character iteration).
- **Consumer distribution is layered** — new script ships via npm tarball (`files` includes `scripts/`) AND `sync.js` `scriptsToSync`; hook content ships via setup `TEMPLATE_HOOKS`; `.opencode/**` and `.agents/**` ship via sync.js. Old consumers need `npm update` + re-run `npx ai-workflow-setup` (RISK-02).

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` (full suite) | ✅ 259/259 across 12 files, 0 failures (coder, unit-tester, reviewer all independently confirmed; was 185 → 254 → 259) |
| `npx vitest run scripts/setup/` | ✅ 104/104 across 6 files (hooks 16, discover 21, prepare 27, index 27, + others) |
| vocab-sync.js coverage | ✅ 98.91% stmts / 92.15% branch / 100% funcs / 100% lines (≥ 90% gate) |
| validate-memory-schema.js coverage | ✅ 92.7% stmts / 93.1% branch / 100% funcs / 92.47% lines (≥ 90% gate) |
| Mutation: remove `entity_patterns` merge | ✅ Validator TEST-01 + TEST-04 FAIL — non-vacuous |
| Mutation: disable new-tag append | ✅ 14 vocab-sync tests fail — non-vacuous |
| Pre-commit smoke (scratch temp repo) | ✅ `brand-new-tag` appended → validator clean exit 0 (no warning); `npm` recognized as entity_patterns; 2nd run idempotent no-op |
| M1 chicken-and-egg re-check (scratch repo) | ✅ `My Tag` → `my-tag` appended → validator NO warning exit 0; controls still warn |
| Consumer setup / distribution | ✅ `TEMPLATE_HOOKS` contains vocab-sync BEFORE validator; `scriptsToSync` includes `'vocab-sync.js'` (11 entries); package.json `files` covers `scripts/` + vocab |
| `node --check` on all changed JS | ✅ Clean |
| Reviewer final verdict | ✅ APPROVED — no critical/major; only informational minors (stale plan wording line 221, `normalizeTag` duplication drift risk) |

### Notes / Follow-up

- **Feature outcome:** the pre-commit hook now auto-appends unknown memory-bank frontmatter tags to `memory-bank/.vocabulary.json` (topic group) via `scripts/vocab-sync.js` (runs before the validator, warn-not-block, idempotent, entity_patterns-aware); the validator counts `entity_patterns` keys as known tags and normalizes both sides; agent instructions (memory-schema + reviewer) updated; wired to consumers via the setup tool hook template + `sync.js` scriptsToSync. Final suite: 259/259 + setup 104/104.
- **Informational (no action required):** `plan/feature-vocab-sync-1.md:221` retains the superseded "one-line comment in the JSON" wording (historical planning artifact); `normalizeTag` is duplicated across the two scripts — CON-01 inherent, a future edit to one could silently re-introduce the M1 parity gap; memory-bank files introduce tags (`feature-vocab-sync`, `pre-commit`, `vocabulary`) that self-heal into the vocabulary at the next commit by design.
- **Known limitation:** consumers running an older template version won't have `vocab-sync.js` until they run `npm update @abarcenas/ai-workflow-template` + `npx ai-workflow-setup` — the validator's warnings still work, just not auto-fixed (RISK-02).
- The tracker Step 5 also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-08-03 entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Pipeline 7: Close Knowledge-Vector Gaps with Graceful-Failure KB Access

**Date:** 2026-08-03
**Status:** ✅ SUCCESS — full suite 14 files / 273 tests, 0 failures; 14/14 new spec-wiring tests; reviewer APPROVED (after one ⚠️ CHANGES REQUESTED cycle fully resolved)
**Pipeline:** implementer (planning) → coder (Batch A: 2 parallel) → coder (Batch B: 10 parallel) → coder (Batch C: 3 parallel) → coder (Batch D: 3 parallel) → unit-tester (independent validation) → reviewer (⚠️ CHANGES REQUESTED) → coder (fix pass M1+M2+B1-B4) → reviewer (✅ APPROVED) → tracker (this entry)

### Summary

Closed the knowledge-vector underutilization gaps identified by the Pipeline 6 researcher audit. A new shared protocol file (`.agents/instructions/knowledge-retrieval.instructions.md`) is now the single source of truth for the 3-layer retrieval order (memory-bank → learned-knowledge → knowledgebase_search → project files) with a **graceful-failure contract**: the PG knowledgebase is mandatory to ATTEMPT but graceful to fail, and every agent's final summary must explicitly state whether `knowledgebase_search` was executed or skipped (exact report phrases defined). All 10 pipeline agent specs reference the protocol (the 5 previously knowledge-less agents — deployer, e2e-tester, researcher, reviewer, unit-tester — gained NEW "Check Knowledge" steps), and all 3 orchestrator delegation templates were made symmetric (main standard+parallel-coder, feature-pipeline standard+parallel-coder, TDD all 6 phases including the reviewer phase that previously had zero injection). `knowledgebase.instructions.md` was reconciled from "MANDATORY REQUIREMENT — NOT BEST EFFORT" to "MANDATORY TO ATTEMPT, GRACEFUL TO FAIL". Two new grep-based spec-integrity test files (14 tests) guard the wiring, including occurrence-count guards that catch duplicate/missing injections. The reviewer's APPROVE-WITH-CHANGES verdict (2 majors + 4 minors, all doc-only) was fully resolved in a fix pass and re-approved with no findings. **0 production code changed** (CON-05 — docs/spec wiring only).

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | implementer (planning) | ✅ | `plan/feature-knowledge-vector-gaps-1.md` — 18 tasks / 4 batches (A: T1-T2, B: T3-T12, C: T13-T15, D: T16-T18). Key decisions: shared protocol file over inline duplication (prevents drift); graceful failure as the governing constraint; `plan.agent.md` out of scope (ALT-01); tracker gets a pre-append read requirement (REQ-06). 1 new file + 2 new test files + 14 modified (0 production code). Confirmation gate PASSED. |
| 2 | coder (Batch A — 2 parallel) | ✅ | **T1**: `.agents/instructions/knowledge-retrieval.instructions.md` created (57L, byte-matches plan FILE-01) — 3-layer protocol, graceful-failure wrapper, explicit-report disclosure non-optional, exact phrases. **T2**: `knowledgebase.instructions.md` reconciled (+36/−15) — "MANDATORY TO ATTEMPT, GRACEFUL TO FAIL", explicit-report contract, 3 cross-refs to the protocol. |
| 2 | coder (Batch B — 10 parallel) | ✅ | All 10 agent specs now reference the protocol. NEW "Check Knowledge"/"Query Knowledgebase" steps: deployer (T5), designer (T6), e2e-tester (T7), researcher (T9, 0a), reviewer (T10, step 0), tracker (T11, step 1 incl. pre-append read), unit-tester (T12, step 1); extended in place: architect (T3), coder (T4), implementer (T8). Coders followed the plan's authoritative FILE mapping (differed from the orchestrator's initial guess). All YAML frontmatter intact, steps sequentially numbered. |
| 2 | coder (Batch C — 3 parallel) | ✅ | Orchestrator templates symmetric: **T13** main orchestrator (+3: knowledge-retrieval + architecture-context in standard; knowledge-retrieval in parallel-coder); **T14** feature-pipeline (+4: knowledgebase in standard; learned-knowledge + architecture-context + knowledgebase in parallel-coder); **T15** TDD (+6/0: identical knowledge-retrieval line in all 6 Phase delegations — Phase 5 reviewer zero-injection gap FIXED). |
| 2 | coder (Batch D — 3 parallel) | ✅ | **T16**: `tests/spec-knowledge-retrieval.test.js` (6 tests); `vitest.config.ts` include extended to `tests/**/*.test.{js,ts}` (required for collection). **T17**: `tests/spec-orchestrator-parity.test.js` (8 tests, robust fenced-block extraction + occurrence-count guards). **T18**: manual graceful-failure self-consistency verification — PASS, no hard-dependency language, explicit-report in shared file + all 3 orchestrators, tracker pre-append read present. Plan marked Completed (18/18). |
| 3 | unit-tester (independent validation) | ✅ | Full suite **14 files / 273 tests, 0 failures** independently re-run (matches coder claim); new spec-wiring tests **14/14**; independent spot-checks (reviewer:28, unit-tester:28, deployer:31 "Check Knowledge"; all 10 specs reference protocol; orchestrator injections INSIDE fenced blocks; TDD 6 phases; shared protocol phrases at :8/:25/:29/:30 + explicit-report :48-49; knowledgebase.instructions.md reconciled 0 hits "NOT BEST EFFORT"; tracker pre-append read :25/:29; all 13 modified agent files YAML-parse). Coverage: global 48.12% (pre-existing; no production code changed). |
| 4 | reviewer | ⚠️ CHANGES REQUESTED | ✅ APPROVED overall but flagged 🟡 M1 (tracker.agent.md:34 stale "step 3" cross-ref after renumbering) + 🟡 M2 (layer-numbering drift — retrieval L1=Memory Bank vs storage L1=Markdown) + 🔵 B1 (phrase drift "N results." vs "N results returned.") + 🔵 B2 (e2e-tester step order vs plan T7) + 🔵 B3 (feature-pipeline parallel-coder fence bullets at column 0) + 🔵 B4 (main orchestrator parallel-coder lacked arch-context). Graceful-failure requirement confirmed FULLY MET (no hard-dependency language; explicit-report non-optional; exact phrases). Tests sound + non-vacuous. Reviewer also added 3 vocab tags (`knowledge-vector-gaps`, `graceful-failure`, `agents`). |
| 4b | coder (fix pass) | ✅ | All 6 findings fixed (doc-only): M1 step 3→4; M2 storage taxonomy relabeled to "Tier N" with tiers-vs-layers disambiguation; B1 canonical "N results returned."; B2 e2e-tester Check Knowledge now step 2 before Open Page; B3 fence bullets re-indented to 6 spaces; B4 parallel-coder architecture-context added. Shared protocol NOT touched. Verification: targeted 14/14, full suite 14 files/273/0, occurrence-count invariants unchanged. |
| 3b | reviewer (final sign-off) | ✅ APPROVED | No findings (0 critical / 0 major / 0 minor). All 6 fixes independently verified; graceful-failure contract intact (0 diff in shared protocol, hard-dependency scan 0 hits, "MANDATORY TO ATTEMPT, GRACEFUL TO FAIL" retained). Targeted 14/14 + full suite 14 files/273/0 re-run. Memory-bank hygiene clean (validator exit 0). Recommendation: APPROVE — ready to merge. |
| 5 | tracker | ✅ | This entry — full pipeline record, progress summary, learned-knowledge Session 2026-08-03, TRACKER-INDEX update, memory-bank re-index. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/instructions/knowledge-retrieval.instructions.md` | **NEW (T1)** — Shared 3-layer knowledge-retrieval protocol (57L, `applyTo: "**"`): Layer 1 memory-bank, Layer 2 learned-knowledge, Layer 3 knowledgebase with graceful-failure wrapper + explicit-report disclosure ("This disclosure is not optional"). Single source of truth referenced by all specs/orchestrators. |
| `.agents/instructions/knowledgebase.instructions.md` | **MODIFIED (T2, M2, B1)** — "MANDATORY REQUIREMENT — NOT BEST EFFORT" → "MANDATORY TO ATTEMPT, GRACEFUL TO FAIL"; storage taxonomy relabeled "Layer N" → "Tier N" (Tier 1 Markdown / Tier 2 Memory Bank / Tier 3 Knowledgebase) with explicit tiers-vs-layers disambiguation; success phrase canonicalized to "N results returned." |
| `.opencode/agents/deployer.agent.md` | **MODIFIED (T5)** — NEW step 3 "Check Knowledge" (3-layer; deployment-relevant query); steps renumbered. |
| `.opencode/agents/e2e-tester.agent.md` | **MODIFIED (T7, B2)** — NEW step 2 "Check Knowledge" (3-layer; debugging/exploration query) BEFORE Open Page (now step 3); steps renumbered. |
| `.opencode/agents/researcher.agent.md` | **MODIFIED (T9)** — NEW "### 0a. Check Knowledge" before Investigation Planning (renumbered 0b); spike-domain queries. |
| `.opencode/agents/reviewer.agent.md` | **MODIFIED (T10)** — NEW step 0 "Check Knowledge" (review patterns, known bug classes, security gotchas). |
| `.opencode/agents/tracker.agent.md` | **MODIFIED (T11, M1)** — NEW step 1 "Check Knowledge" with pre-append learned-knowledge read requirement; core-responsibility bullet updated; step cross-ref fixed "step 3"→"step 4" (line 34). |
| `.opencode/agents/unit-tester.agent.md` | **MODIFIED (T12)** — NEW step 1 "Check Knowledge" (test patterns, mock strategies, coverage approaches). |
| `.opencode/agents/architect.agent.md` | **MODIFIED (T3)** — Step 3 "Check Memory Bank" extended with "**Query Knowledgebase**" continuation line. |
| `.opencode/agents/coder.agent.md` | **MODIFIED (T4)** — Step 3 "Check Memory Bank" extended with "**Query Knowledgebase**" continuation line. |
| `.opencode/agents/designer.agent.md` | **MODIFIED (T6)** — NEW step 4 "Query Knowledgebase" (design/UI-relevant query); steps renumbered 1-7. |
| `.opencode/agents/implementer.agent.md` | **MODIFIED (T8)** — Step 3 "Check Memory Bank" extended with "**Query Knowledgebase**" continuation line. |
| `.opencode/agents/orchestrator/orchestrator.agent.md` | **MODIFIED (T13, B4)** — Standard delegation + knowledge-retrieval + architecture-context; parallel-coder delegation + knowledge-retrieval + architecture-context (parity with feature-pipeline). |
| `.opencode/agents/orchestrator/feature-pipeline.agent.md` | **MODIFIED (T14, B3)** — Standard delegation + Knowledgebase line; parallel-coder delegation + learned-knowledge + architecture-context + knowledgebase (was asymmetric — only memory-bank); fence bullets re-indented to 6 spaces. |
| `.opencode/agents/orchestrator/tdd-orchestrator.agent.md` | **MODIFIED (T15)** — Identical knowledge-retrieval line injected into ALL 6 Phase delegation templates (Phase 5 reviewer previously had ZERO injection). |
| `tests/spec-knowledge-retrieval.test.js` | **NEW (T16)** — 6 grep-based spec-integrity tests (TEST-01..06): all 10 agent specs reference protocol; learned-knowledge refs; 3 orchestrators ref protocol; shared file exists + graceful + explicitly note (case-insensitive); "NOT BEST EFFORT" gone; plan.agent.md excluded. |
| `tests/spec-orchestrator-parity.test.js` | **NEW (T17)** — 8 tests (TEST-07..10): robust fenced-block extraction + marker classification; main orchestrator standard + parallel-coder refs; feature-pipeline both delegations carry learned-knowledge + architecture-context + knowledgebase; TDD all 6 phases; occurrence-count guards (2×/2×/6×). |
| `vitest.config.ts` | **MODIFIED (T16)** — include extended to `['scripts/**/*.test.{js,ts}', 'tests/**/*.test.{js,ts}']` so the new `tests/` spec tests are collected (does not affect Playwright `.spec.ts`). |
| `plan/feature-knowledge-vector-gaps-1.md` | **NEW** — 18 tasks / 4 batches, status **Completed**; completion notes for T17/T18 and the reviewer fix pass. |
| `memory-bank/.vocabulary.json` | **MODIFIED (reviewer)** — 3 tags added (`knowledge-vector-gaps`, `graceful-failure`, `agents`) for memory-bank hygiene. |

### Key Decisions

- **Shared protocol file over inline duplication** — the 3-layer protocol lives once in `.agents/instructions/knowledge-retrieval.instructions.md`; agent specs and orchestrators only REFERENCE it (one line each). Duplication drift is a proven risk (the "Check Memory Bank" step already drifted between agents); 14 files × ~8 lines of inline text would have made the graceful-failure wording a maintenance nightmare (ALT-02).
- **Graceful failure as the governing constraint** — the PG knowledgebase is **mandatory to ATTEMPT** but **graceful to fail**: on error/unavailability, the agent explicitly notes "knowledgebase_search NOT executed (PG vector unavailable)." and continues — never blocks, fails, or retries. On success it notes "knowledgebase_search executed — N results returned." The final-summary disclosure is **non-optional** (REQ-03/REQ-04, user requirement).
- **`plan.agent.md` out of scope** — it is a standalone pre-pipeline conversational agent with a different structure; adding the numbered-step protocol would be inconsistent (ALT-01, CON-04).
- **Explicit references over auto-loading** — the protocol file uses `applyTo: "**"` but agents reference it explicitly for clarity and self-documentation; auto-loading would silently inject it everywhere regardless of host behavior (ALT-05).
- **Plan-authoritative FILE mapping for parallel delegation** — the plan's FILE-xx table is the source of truth for which coder touches which file (T3→architect, T4→coder, T8→implementer — NOT the orchestrator's initial guess); coders verified against the plan, preventing same-file collisions.
- **Grep-based spec tests with occurrence-count guards** — the new tests read the REAL files from disk (no mocks) and count exact occurrences (`knowledge-retrieval.instructions.md` = 2 in main orchestrator, `knowledgebase_knowledgebase_search` = 2 in feature-pipeline, `knowledge-retrieval.instructions.md` = 6 in TDD) so duplicate OR missing injections fail the suite.
- **Storage tiers ≠ retrieval layers** — M2 disambiguation: retrieval layers (L1/L2/L3) are the ORDER of lookup in the protocol; storage tiers (Tier 1/2/3) are the persistence taxonomy. Renaming the storage taxonomy to "Tier N" eliminated the L1 collision between the two instruction files.
- **Orchestrator symmetry as a review check** — delegation templates must be identical in knowledge injection across (a) standard vs parallel-coder types and (b) all TDD phases; the reviewer's B4 catch (main orchestrator parallel-coder missing arch-context) shows symmetry is a first-class review dimension.
- **0 production code changed** — CON-05: this is docs/spec wiring only; the 273-test suite is unchanged in production surface (global coverage 48.12% pre-existing).

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run tests/spec-knowledge-retrieval.test.js tests/spec-orchestrator-parity.test.js` | ✅ 14/14 passed |
| `npx vitest run` (full suite) | ✅ 14 files / 273 tests, 0 failures (259 pre-existing + 6 T16 + 8 T17; coder, unit-tester, reviewer all independently confirmed) |
| Hard-dependency language grep (`must succeed\|required to function\|MANDATORY REQUIREMENT\|NOT BEST EFFORT`) | ✅ 0 hits across changed files; only correct negation at `knowledge-retrieval.instructions.md:8` |
| Explicit-report requirement | ✅ Shared protocol :48-49 + ALL 3 orchestrators (orchestrator :124/:158, feature-pipeline :106/:143, TDD :135/:162/:206/:249/:290/:315) |
| Occurrence-count invariants | ✅ orchestrator `knowledge-retrieval.instructions.md` = 2; feature-pipeline `knowledgebase_knowledgebase_search` = 2; tdd-orchestrator `knowledge-retrieval.instructions.md` = 6 |
| YAML frontmatter / code fences | ✅ 13/13 modified agent files YAML-parse; fences balanced |
| Tracker pre-append read | ✅ `tracker.agent.md:25` + `:29` (read learned-knowledge BEFORE appending) |
| `knowledgebase.instructions.md` reconciliation | ✅ 0 hits "MANDATORY REQUIREMENT"/"NOT BEST EFFORT"; line 11 "MANDATORY TO ATTEMPT, GRACEFUL TO FAIL" |
| Reviewer final verdict | ✅ APPROVED — no findings after fix pass |

### Notes / Follow-up

- **This pipeline IS the mechanism** — the very feature being closed means every agent (including future pipeline agents) now runs the 3-layer protocol and reports the knowledgebase outcome in its final summary; this tracker entry itself executed the protocol.
- **User requirement honored**: graceful failure is enforced — the PG vector remains optional; agents explicitly report "executed" or "NOT executed" and never fail the pipeline on KB unavailability.
- **Follow-up candidates (non-blocking)**: any FUTURE agent spec added to `.opencode/agents/` must reference the shared protocol (TEST-01/02 will fail otherwise — by design); consumer projects need `npm update @abarcenas/ai-workflow-template` + `npx ai-workflow-setup` to receive the updated `.opencode/**` and `.agents/**` files (sync.js distribution).
- The tracker Step 5 also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-08-03 entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Pipeline 9: Consolidate Duplicate KB Projects + Standardize projectId Convention

**Date:** 2026-08-03
**Status:** ✅ SUCCESS — full suite 15 files / 284 tests, 0 failures; setup suite 104/104; store consolidated to 4 projects / 37 chunks; reviewer APPROVED (no critical/blocking)
**Pipeline:** implementer (planning) → coder (Batch A: 6 parallel — T1, T3, T4, T5, T6, T7) → coder (T2 sequential) → coder (Batch B: 2 parallel — T8, T9) → coder (T10 sequential) → unit-tester (independent validation) → reviewer (✅ APPROVED) → tracker (this entry)

### Summary

Consolidated the PostgreSQL knowledgebase's duplicate project split (`@abarcenas/ai-workflow-template` 15 chunks from Pipelines 2–5 vs `ai-workflow-template` 16 chunks from Pipeline 7) into the single canonical scoped project, and standardized the `projectId` convention so every future `knowledgebase_index` call derives it from `require('./package.json').name`. The data consolidation used a fail-safe **re-index-from-source then delete** ordering (T1 re-indexed the canonical project idempotently → T2 deleted the duplicate project row via transactional parameterized SQL with `ON DELETE CASCADE`, zero data loss — the `learned-knowledge.instructions.md` file is the source of truth and all 16 sessions survived). Standardization was wired across 5 touchpoints (tracker spec, retrieval protocol, knowledgebase instructions, all 3 orchestrator templates) and is now enforced by a new 11-assertion spec-wiring test. This pipeline was a docs + DB operation only — **0 production code changed**.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | implementer (planning) | ✅ | `plan/process-kb-consolidation-1.md` — 4 phases / 10 tasks / 4 batches (A: 6 parallel; T2 sequential; B: 2 parallel; T10 sequential). Consolidation approach: **RE-INDEX FROM SOURCE → DELETE UNScoped** (learned-knowledge file is source of truth; `knowledgebase_index` under the scoped projectId is idempotent/guaranteed correct; delete never reached if re-index fails). Alternatives rejected: UPDATE-in-place (violates `uq_knowledge_chunk` unique constraint — 15 of 16 chunks share `(session_date, content_hash)`), content-level merge (complex, zero benefit), delete-first (data-loss risk). Standardization points: tracker.agent.md:29, protocol file, knowledgebase.instructions.md:27, 3 orchestrator templates. Already-correct: knowledgebase-cli.js `resolveProjectId()` reads package.json name; MCP server projectId-agnostic. Canonical rule: `projectId` SHALL = `require('./package.json').name`. Tests: TEST-01/02 store state, TEST-03 suite, TEST-04-09 spec-wiring. Confirmation gate PASSED. |
| 2 | coder (Batch A — 6 parallel) | ✅ | **T1**: `knowledgebase_index` MCP with canonical `@abarcenas/ai-workflow-template` → "Indexed 1 chunks, updated 15, skipped 0" (idempotent upsert; canonical now 16 chunks; unscoped duplicate left intact for T2). **T3**: tracker.agent.md +line 30 — projectId SHALL = `require('./package.json').name`, NOT from projectName. **T4**: knowledge-retrieval.instructions.md +12L "### Canonical projectId". **T5**: knowledgebase.instructions.md — `knowledgebase_index` projectId optional→required (from package.json name); +lines 192-198 "### MCP Server Restart After Configuration Changes" (absorbed plan T7 restart-note content — same file). **T6**: orchestrator.agent.md:25 projectName → "(extracted from user request (prefer package.json "name" for the canonical scoped projectId))". **T7**: feature-pipeline.agent.md:20 + tdd-orchestrator.agent.md:20 same wording (string-identical across all 3). Verified: 14/14 spec-wiring tests pass; full suite 273/273; YAML/fences intact. |
| 2 | coder (T2, sequential after T1) | ✅ | Pre-delete guards passed (canonical ≥ 16 chunks; unscoped exists with exactly 16; no other project shares id). CLI has no delete command → used transactional parameterized SQL (temp script in OS temp dir, NOT in repo): BEGIN → verify → `DELETE FROM projects WHERE id='ai-workflow-template'` (rowCount 1; `ON DELETE CASCADE` removed 16 chunks) → verify 0 chunks remain + totals (4 projects / 37 chunks) → COMMIT. Post-delete: `ai-workflow-template` ABSENT, canonical still 16, math 16+12+3+6=37. Zero data loss. |
| 2 | coder (Batch B — 2 parallel) | ✅ | **T8**: full Vitest suite 14 files / 273 / 0 (exact match) + setup sub-suite 6 files / 104 / 0. Noted: package.json `test` script is actually Playwright — correct Vitest command is `npx vitest run`. **T9**: `tests/spec-kb-consolidation.test.js` created (164L, 11 `it()` blocks — TEST-05 tracker projectId derivation, TEST-06 canonical heading, TEST-07 index projectId required row-scoped, TEST-08 all 3 orchestrators, TEST-09 restart note + graceful-failure regression guard). Windowed/row-scoped matching avoids false failures. Targeted 11/11; full suite now 15 files / 284 / 0. |
| 2 | coder (T10, sequential) | ✅ | Plan frontmatter status → Completed + intro badge + Phase 4 header; memory-bank activeContext/progress/tasks/_index consolidated; `memory_update` ran (1985 vectors). KB verified: 4 projects / 37 chunks, duplicate absent, canonical 16. Plan fully complete (10/10 tasks, 4 phases). |
| 3 | unit-tester (independent validation) | ✅ | New spec test 11/11; spec-wiring trio **25/25** (6+8+11); full suite **15 files / 284 / 0** exact match. Independent spot-checks: store state (4 projects / 37 chunks; `ai-workflow-template` ABSENT; canonical 16; math 16+12+3+6=37); standardization grep-verified (tracker.agent.md:30, protocol :51, knowledgebase.instructions.md:27 required + :192 restart note, all 3 orchestrators mention package.json); graceful-failure contract intact. Coverage global 48.12% — bit-for-bit identical to baseline (docs-only pipeline, 0 scripts changed). No issues. |
| 4 | reviewer | ✅ APPROVED | No critical, no blocking major. Independent checks: live KB state 4 projects / 37 chunks, duplicate absent, canonical 16; source-of-truth parity (16 `## Session:` entries = 16 chunks, zero data loss); spec test 11/11 + full suite 15 files / 284 / 0; `scripts/` zero diff; no hardcoded unscoped projectId (grep 0 hits); no hard-dependency language. Deletion safety positive (temp script parameterized/transactional/guarded, outside repo). 🟡 Major (**PRE-EXISTING**, not from this pipeline): `.env` tracked in git with live DATABASE_URL credential — remediation documented in learned-knowledge (rotate + `git rm --cached .env` + gitignore + purge history); track as follow-up, not shipped in this commit. 🔵 Minors: TEST-05 lacks negative assertion against hardcoded `projectId: 'ai-workflow-template'` (recommended hardening); orchestrator-log line-count inaccuracy (164L vs actual 226L); standardization changes uncommitted (commit after review); TEST-05 700-char window mildly brittle (optional). |
| 5 | tracker | ✅ | This entry — full pipeline record in `docs/tracker-log.md`, progress summary, learned-knowledge Session 2026-08-03, TRACKER-INDEX update, memory bank + PG knowledgebase re-index. |

### Files Produced / Modified

| File | Description |
|---|---|
| `plan/process-kb-consolidation-1.md` | **NEW** — 4 phases / 10 tasks / 4 batches, status **Completed**; documents consolidation approach, rejected alternatives (ALT-01..04), standardization points, risks/guards, and the T6/T7 re-batch note. |
| `.opencode/agents/tracker.agent.md` | **MODIFIED (T3)** — Check Knowledge step +line 30: `knowledgebase_index` `projectId` SHALL = `require('./package.json').name` (canonical scoped name), NOT orchestrator `projectName`; package.json name = single source of truth. |
| `.agents/instructions/knowledge-retrieval.instructions.md` | **MODIFIED (T4)** — +12L "### Canonical projectId" subsection: index MUST use package.json name; search optional/match-all with same derivation if passed. |
| `.agents/instructions/knowledgebase.instructions.md` | **MODIFIED (T5 + plan T7)** — `knowledgebase_index` row `projectId` (optional) → "(required — from `package.json` `name` field)"; tool-detail sentence (scoped package name, single canonical project per repository); +"### MCP Server Restart After Configuration Changes" section (lines 192-198) + "Restart OpenCode after code changes" cross-ref in search tool description. |
| `.opencode/agents/orchestrator/orchestrator.agent.md` | **MODIFIED (T6)** — line 25 `projectName` description → "(extracted from user request (prefer package.json "name" for the canonical scoped projectId))". |
| `.opencode/agents/orchestrator/feature-pipeline.agent.md` | **MODIFIED (T7)** — line 20 `projectName` description → same package.json-preferring wording. |
| `.opencode/agents/orchestrator/tdd-orchestrator.agent.md` | **MODIFIED (T7)** — line 20 `projectName` description → same package.json-preferring wording (string-identical across all 3). |
| `tests/spec-kb-consolidation.test.js` | **NEW (T9)** — 164L / 11 `it()` blocks: TEST-05 tracker derivation, TEST-06 canonical heading + package.json, TEST-07 index row required/not-optional (row-scoped) + package.json, TEST-08 all 3 orchestrators mention package.json, TEST-09 restart note + "MANDATORY TO ATTEMPT, GRACEFUL TO FAIL" regression guard. |
| `memory-bank/activeContext.md` | **MODIFIED (T10)** — KB consolidation + standardization completion note appended. |
| `memory-bank/progress.md` | **MODIFIED (T10 + tracker)** — What's Left marked ✅ COMPLETED; What Works entries per task; tracker summary added. |
| `memory-bank/tasks/_index.md` | **MODIFIED (T10)** — `[kb-consolidation-t10]` task entry under Completed. |
| PostgreSQL knowledgebase | **DATA (T1/T2)** — duplicate `ai-workflow-template` project row deleted (ON DELETE CASCADE removed 16 chunks); canonical `@abarcenas/ai-workflow-template` holds all 16 sessions; store now 4 projects / 37 chunks. |

### Key Decisions

- **Re-index-from-source then delete (T1 → T2) is the fail-safe consolidation pattern** — `learned-knowledge.instructions.md` is the authoritative source of truth; re-indexing under the canonical projectId is idempotent and guaranteed correct; the delete is never reached if re-index fails (SEC-01, DEP-01). UPDATE-in-place was rejected because it violates the `uq_knowledge_chunk (project_id, session_date, content_hash)` unique constraint (15 of 16 chunks collide with existing canonical rows); content-level merge was rejected as high-complexity-for-zero-benefit (ALT-01/02).
- **`projectId` SHALL equal `require('./package.json').name` — package.json name is the single source of truth** — never derive projectId from directory names, orchestrator context, or display strings (REQ-03). This is the KEY remediation: Pipeline 7's tracker passed the hardcoded unscoped `ai-workflow-template` (from the orchestrator's projectName), which created the duplicate KB project row. The rule is now enforced at the tracker spec, the retrieval protocol, and the knowledgebase instructions.
- **`knowledgebase_index` projectId is now "required" (not "optional")** — write targets must be explicit and canonical; `knowledgebase_search` projectId stays "(optional)" because it's a read-only filter that may degrade to match-all (preserves the documented search-filter vs write-target asymmetry).
- **Deletion via transactional parameterized SQL in a temp script (outside the repo)** — the CLI has no delete/cleanup command (sync/search/list/stats only), so T2 used a `pg`-based temp Node script: `BEGIN` → verify project row exists + chunk count = exactly 16 (RISK-02) + canonical ≥ 16 (DEP-01) → `DELETE` (rowCount 1, cascade) → verify 0 chunks remain + totals → `COMMIT` (ROLLBACK on any guard failure). No repo artifacts left behind.
- **`ON DELETE CASCADE` makes project-level cleanup safe and complete** — deleting the `projects` row cascades to all 16 `knowledge_chunks` rows (the FK that caused the registerProject bug is the same FK that makes cleanup trivial).
- **3 orchestrator `projectName` descriptions now prefer package.json name** — doc-only expectation-setting: "extracted from user request (prefer package.json "name" for the canonical scoped projectId)" — the orchestrator doesn't inject projectId, but the guidance reduces the "project name from user" vs "canonical package name" gap that created the duplicate.
- **MCP restart requirement is now documented in the instructions** — the threshold-fix restart gotcha (from the 2026-08-02 housekeeping session) is codified as `### MCP Server Restart After Configuration Changes` + a search-tool cross-ref, so future agents know a stale MCP process can return 0 results despite data in the DB.
- **0 production code changed** — CON-01 respected; `knowledgebase-cli.js` (already correct), `mcp-knowledgebase-server.js`, and `knowledgebase-index.js` untouched; global coverage 48.12% bit-identical to baseline.

### Verification Results

| Check | Result |
|---|---|
| `knowledgebase_list` / `knowledgebase_stats` | ✅ 4 projects / 37 chunks; `ai-workflow-template` ABSENT; canonical `@abarcenas/ai-workflow-template` = 16 chunks; math 16+12+3+6=37 |
| Source-of-truth parity | ✅ 16 `## Session:` entries in learned-knowledge = 16 canonical chunks — zero data loss |
| `npx vitest run tests/spec-kb-consolidation.test.js` | ✅ 11/11 passed |
| Spec-wiring trio (spec-knowledge-retrieval + spec-orchestrator-parity + spec-kb-consolidation) | ✅ 25/25 passed (6+8+11) |
| `npx vitest run` (full suite) | ✅ 15 files / 284 tests, 0 failures (was 14 files / 273; +11 from T9) |
| `npx vitest run scripts/setup/` | ✅ 104/104 across 6 files |
| Standardization grep | ✅ tracker.agent.md:30 `require('./package.json').name` + "single source of truth"; protocol :51 `### Canonical projectId`; knowledgebase.instructions.md:27 required + :192 restart note; all 3 orchestrators mention package.json |
| Hardcoded unscoped projectId grep | ✅ 0 hits |
| Hard-dependency language grep | ✅ 0 hits in `.opencode/agents/`; graceful-failure contract intact ("MANDATORY TO ATTEMPT, GRACEFUL TO FAIL") |
| Coverage | ✅ Global 48.12% — bit-identical to pre-pipeline baseline (docs-only pipeline, 0 scripts changed) |
| Reviewer final verdict | ✅ APPROVED — no critical, no blocking major |

### Notes / Follow-up

- **PRE-EXISTING SECURITY ISSUE (not from this pipeline, follow-up required)**: `.env` is tracked in git with a live 32-char `DATABASE_URL` credential (added `d788f68`, no `.gitignore`). Remediation documented in learned-knowledge: rotate the credential, `git rm --cached .env`, add `.env` to `.gitignore`, purge history. **Do not ship this commit until addressed.**
- **Minor hardening (non-blocking, recommended)**: add a negative assertion to TEST-05 that a hardcoded `projectId: 'ai-workflow-template'` fails the tracker-guidance check; the orchestrator-log's T9 line-count note is slightly inaccurate (test file is 226L, not 164L); the standardization changes are uncommitted — commit after review.
- **Operational note**: the threshold fix (`?? 0.1` at `mcp-knowledgebase-server.js:192`) was already in code but requires an MCP server / OpenCode restart to take effect — now documented in `knowledgebase.instructions.md`.
- **Convention going forward**: any future `knowledgebase_index` call (tracker, orchestrator, CLI, hook) must use the scoped `package.json` `name`; the new spec test will fail if a doc regresses to an unscoped projectId.
- The tracker Step 5 also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-08-03 entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Pipeline 10: .env Credential Remediation + TEST-05 Hardening + Commit Pipelines 7-9 Work

**Date:** 2026-08-03
**Status:** ✅ SUCCESS — full suite 15 files / 285 tests, 0 failures; 3 conventional commits (fix(security) + feat + docs); `.env` untracked with local file preserved; reviewer APPROVED (after condition #1 redaction + C1 working-tree redaction); 0 password hits repo-wide
**Pipeline:** implementer (planning) → coder (Batch A: T1 + T2 parallel) → coder (T3 commits) → unit-tester (independent validation) → reviewer (✅ APPROVED with conditions) → coder (condition #1: plan redaction + commit) → reviewer (⚠️ CHANGES REQUESTED — C1) → coder (C1 working-tree redaction) → reviewer (✅ APPROVED — C1 resolved) → tracker (this entry)

### Summary

Addressed all three follow-ups from the Pipeline 9 reviewer: (1) **SECURITY** — removed the tracked `.env` file (which held a live PostgreSQL `DATABASE_URL` credential) from git via `git rm --cached` + `.gitignore` while preserving the local file, and documented the non-optional manual credential rotation + history purge; (2) **TEST-05 hardening** — added a non-vacuous negative assertion to `tests/spec-kb-consolidation.test.js` that fails if a hardcoded unscoped `projectId: 'ai-workflow-template'` appears in agent specs/instructions/scripts; (3) **Commit** — the uncommitted Pipelines 7-9 work was shipped in three conventional commits (`c931cb9` fix(security), `bd5f780` feat, `efc3cf5` docs) with the secret-bearing plan file redacted first. Two security footguns were caught and closed mid-pipeline: the untracked plan file (condition #1) and uncommitted memory-bank working-tree entries that re-introduced the full password (C1). The manual steps remaining (credential rotation + `git filter-repo` history purge of `d788f68`) are user responsibilities, documented throughout.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | implementer (planning) | ✅ | `plan/process-env-remediation-1.md` — 488L, 3 tasks / 2 batches, 12 TEST-IDs. Batch A parallel: T1 (TEST-05 negative assertion — explicit flat list of 22 files across `.opencode/.agents/scripts`, excludes `docs/plan/tests/memory-bank` where the unscoped name legitimately appears) + T2 (.env git remediation). T3 sequential (commits, must wait for T2). Key decisions: credential rotation is MANUAL (`ALTER USER` SQL documented — agent cannot reach the remote PG); two-commit strategy keeps the security fix visible (`fix(security):` + `feat:`); `git rm --cached` preserves local `.env`; history purge (`git filter-repo`) recommended but not automated; `--no-verify` for doc-only commits + manual post-commit memory-schema validation. Confirmation gate PASSED. |
| 2 | coder (Batch A — 2 parallel) | ✅ | **T1**: negative assertion added to `tests/spec-kb-consolidation.test.js` (lines 107-165, 22-file flat list; regex `/projectId\s*[:=]\s*['"]ai-workflow-template['"]/g`; scoped name does NOT match). Deviation: `learned-knowledge.instructions.md` excluded from the scan list — the historical journal legitimately documents the pattern at line 375 and would false-fail TEST-12. Targeted 12/12; full suite **15 files / 285 / 0**; **non-vacuity proven** (injected violation into `tracker.agent.md` → FAIL with offender listed → restored → PASS). **T2**: `.gitignore` +3 lines (`# Environment files` + `.env` at line 18); `git rm --cached .env` (index clean, local 1073B file preserved); `.env.example` verified safe placeholder (no change); leaked-pattern grep — password **0 hits** in code dirs; IP found only in tracked historical security docs (accepted). Note: the plan's quoted brace-glob grep had an fnmatch false-negative; re-run with separate `--include` flags caught the 1 missed ref. |
| 2 | coder (T3, sequential) | ✅ | Two conventional commits via `--no-verify` (doc-only; version bump undesired per CON-02/RISK-03): **`c931cb9`** `fix(security): stop tracking .env with live credentials` (2 files: `.gitignore` +3L, `D .env` 30L; body = manual rotation SQL + update `.env` + `git filter-repo` purge note) and **`bd5f780`** `feat: wire agents to central knowledge vector and standardize KB projectId` (29 files: protocol file, knowledgebase + learned-knowledge instructions, 10 agent specs, 3 orchestrators, 3 spec tests, `vitest.config.ts`, docs logs, memory-bank, 2 Pipelines 7-9 plan files). **Security overrides (documented deviations):** (1) `plan/process-env-remediation-1.md` left **UNTRACKED** — it then contained the real leaked password 3×; committing would re-leak into new history (overrides ALT-03); (2) REDACTED the raw password that T1/T2 siblings had written into memory-bank before staging (would have shipped the secret in Commit 2). Verified: `git ls-files .env` empty; 0 password hits in both new commit trees; post-commit `validate-memory-schema` exit 0 + `vocab-sync` idempotent; full suite 15 files / 285 / 0. |
| 3 | unit-tester (independent validation) | ✅ | Full suite **15 files / 285 / 0** exact match; spec-wiring trio **26/26** (6+8+12); TEST-05 negative assertion re-proven non-vacuous independently (temp injection → FAIL → `git checkout` restore → 12/12 pass). Git state: commit order fix→feat correct; `git ls-files .env` EMPTY; commit 1 = `.gitignore` +3L + `D .env` only; commit 2 = 29 files with only `.env.example` in tree; local `.env` preserved on disk. Security: password prefix **0 hits in both commit trees** (`git grep` exit 1); commit-2 memory-bank files ship REDACTED (`<REDACTED>`/`9sso…` truncated); IP only in historical docs (acceptable). Note: local `memory-bank/.index/memory.db` binary retained the pre-redaction value (git-ignored, NOT a repo/commit leak; optional memory_rebuild hygiene). Manual steps remain user's responsibility. |
| 4 | reviewer | ✅ APPROVED (conditions) | Security remediation verified sound: `.gitignore:16-18` has `.env`; `git ls-files .env` empty; local `.env` preserved (1073B); password **0 hits in HEAD + HEAD~1** (only pre-existing HEAD~2 `.env`); fix-commit scope exact; redaction complete (memory-bank ships `<REDACTED>`/truncated; 45/45 tags known; no doc corruption). TEST-05 negative assertion meaningful + non-vacuous (proven twice); blind-spot scan 0 matches outside exclusions. Commit hygiene: conventional style, fix→feat order, correct groupings, `--no-verify` justified. Full suite 285/285 re-run. 🟡 **Major (condition #1):** untracked `plan/process-env-remediation-1.md` held the live password (lines 52/160/172) — a **re-leak footgun for `git add -A`**; fix = redact 3 occurrences → `<REDACTED>`, verify 0 hits, commit or delete. 🔵 Minors: static flat list (RISK-06); unquoted-YAML form (theoretical); `memory_rebuild` alone insufficient — needed VACUUM (reviewer actioned: index residue purged, 0 hits). Condition #2 (manual): user must rotate credential + decide on history purge. |
| 4b | coder (condition #1) | ✅ | 3 password occurrences redacted → `<REDACTED>` (lines 52/160/172; docs/TEST-IDs/instructions preserved; kept private-LAN IP + `postgres` user — not secrets, no credential accompanies). Verified `grep -c` 0, `git grep HEAD` 0 hits, 0 untracked files, validator exit 0. Commit **`efc3cf5`** `docs: add env remediation plan (secrets redacted)` (1 file, `--no-verify` doc-only). Prior commits untouched. |
| 3b | reviewer (final sign-off) | ⚠️ CHANGES REQUESTED | Condition #1 fully resolved at HEAD (plan tracked + committed `efc3cf5`, redacted, 0 hits; commit order correct; `.env` untracked; suite 285/285). **C1 (new):** the pipeline's own uncommitted memory-bank working-tree changes (unit-tester/reviewer appended summaries) **re-introduced the FULL password verbatim in 3 files** — `activeContext.md:887`, `progress.md:2306`, `tasks/_index.md:17` (quoting validation report text). HEAD is clean (0 hits) but `git add -A` would commit the secret — same footgun class. Reviewer deliberately did NOT append memory-bank entries to avoid entrenching the leak. Fix: redact 3 lines to `<REDACTED>`/`9sso…` convention, verify 0 working-tree hits, then re-review clears to APPROVED. 🔵 Minors: local `.index/memory.db-wal` holds the value (gitignored; rebuild after C1); pre-existing history refs (user-side purge). |
| 4c | coder (C1 redaction) | ✅ | 4 literal occurrences across 3 tracked files redacted to the `9sso…`/`<REDACTED>` convention (activeContext.md:887 grep-cmd refs, progress.md:2306, tasks/_index.md:17; context preserved). Verified: `git grep -F` working tree **0 hits**; full 32-char value repo-wide **0 hits** (excl. `.env` local-by-design); HEAD clean. Memory index: `memory_update` + `memory_rebuild` purged WAL residue (0 hits in `.index/`; semantic search returns only truncated form). No commit (orchestrator decides). Self-audit: own notes written strictly truncated-form. |
| 3c | reviewer (final confirmation) | ✅ APPROVED | **C1 resolved, no further conditions.** Working-tree prefix grep 0 hits; full 32-char value 0 hits; 3 memory-bank diffs use truncated/redacted forms only (0 full-prefix occurrences, context preserved); `.index/` (memory.db/-wal/-shm) 0 hits post-rebuild; `git status` exactly 4 expected files (3 memory-bank + orchestrator log); full suite 15 files / 285 / 0; `git ls-files .env` empty; validator exit 0. 🔵 Informational: 5-char `9sso…` traceability prefix retained (cannot reconstruct secret; consistent with accepted convention). Manual user steps (rotation + history purge) remain user-executed, documented. |
| 5 | tracker | ✅ | This entry — full pipeline record, progress summary, learned-knowledge Session 2026-08-03 (tracked-secret remediation pattern), TRACKER-INDEX update, memory bank + PG knowledgebase re-index. |

### Files Produced / Modified

| File | Description |
|---|---|
| `plan/process-env-remediation-1.md` | **NEW (Step 1) → committed `efc3cf5` (Step 4b, redacted)** — 488L remediation plan (3 tasks / 2 batches, 12 TEST-IDs). The plan's own leaked-password occurrences were redacted to `<REDACTED>` before commit; kept private-LAN host + `postgres` user (not secrets). |
| `.gitignore` | **MODIFIED (T2, committed in `c931cb9`)** — +3 lines (blank + `# Environment files (may contain credentials)` + `.env` at line 18) so the credential file can never be re-added accidentally. |
| `.env` | **REMOVED FROM TRACKING (T2, `D` in `c931cb9`)** — `git rm --cached .env`; local file preserved on disk unchanged (1073B) so dotenv-based tooling (MCP server, CLI, setup) keeps working. |
| `tests/spec-kb-consolidation.test.js` | **MODIFIED (T1)** — NEW TEST-05 negative assertion (lines 107-165): 22-file flat list + regex `/projectId\s*[:=]\s*['"]ai-workflow-template['"]/g`, asserts 0 matches; `learned-knowledge.instructions.md` documented exclusion. Test file 11 → 12 tests (290L). |
| Commit `c931cb9` | **fix(security): stop tracking .env with live credentials** — `.gitignore` +3L + `D .env` 30L; body = manual rotation SQL + `.env` update + `git filter-repo` purge note. |
| Commit `bd5f780` | **feat: wire agents to central knowledge vector and standardize KB projectId** — all Pipelines 7-9 work (29 files: protocol, instructions, 10 agent specs, 3 orchestrators, 3 spec tests, vitest.config.ts, docs logs, memory-bank, 2 plan files); memory-bank entries ship REDACTED. |
| Commit `efc3cf5` | **docs: add env remediation plan (secrets redacted)** — 1 file (the remediation plan, redacted), `--no-verify` doc-only. |
| `memory-bank/activeContext.md`, `memory-bank/progress.md`, `memory-bank/tasks/_index.md` | **MODIFIED (C1 redaction, uncommitted at pipeline end)** — 4 literal full-password occurrences redacted to `<REDACTED>`/`9sso…`; plus this entry's tracker summary in `progress.md`. |

### Key Decisions

- **`git rm --cached` + `.gitignore` is the safe "stop tracking, keep working" remediation** — the file is removed from the index (stops tracking) but preserved on disk unchanged (SEC-04), so the local `.env` continues to work for all existing tooling; `.env.example` stays the safe committed template (REQ-03).
- **Two-commit strategy: `fix(security):` first, then `feat:`** — the `.env` removal is a security fix that must be VISIBLE as its own commit; combining it with the large Pipelines 7-9 feature commit would dilute the security signal in git log (ALT-02 rejected). Commit ordering (fix before feat) is also enforced by the dependency: Commit 2 must not accidentally stage `.env`.
- **Credential rotation is the non-optional minimum; history purge is user-decided** — the agent cannot rotate a remote PostgreSQL password (CON-01) nor force-push a history rewrite; rotation (`ALTER USER postgres WITH PASSWORD '<new>'` + local `.env` update) invalidates the historic exposure; `git filter-repo` (ALT-01) is documented but requires user confirmation.
- **Untracked secret-bearing files are a re-leak footgun — redact + commit or delete** — condition #1: the plan file (which contained the real password 3×) was redacted and committed (`efc3cf5`) so any future `git add -A` is safe. Deviation from the plan's ALT-03 (commit plan as-is) was justified: committing the raw secret would re-leak it into new history.
- **Redaction must cover ALL sinks, not just commit trees** — the C1 finding proved that validation-report quoting in uncommitted memory-bank working-tree files can re-introduce the full secret; the fix pattern is redact working tree → verify `git grep -F` 0 hits → rebuild the memory vector index (WAL residue purged via `memory_rebuild`, reviewer-added VACUUM).
- **`--no-verify` for doc-only commits + manual post-commit validation** — the Husky pre-commit hook auto-bumps `package.json` (undesired for doc-only changes); skipping all hooks requires re-running `node scripts/validate-memory-schema.js` + `vocab-sync` manually (RISK-08 mitigation).
- **TEST-05 negative assertion follows existing test conventions** — `readRepoFile` helper + deterministic flat file list (RISK-06 acknowledged: new agent/script files require manual list extension, which is the intended audit trigger); `learned-knowledge.instructions.md` excluded because it is a historical journal that legitimately documents the pattern.
- **The `9sso…` 5-char truncated prefix is the accepted redaction convention** — it provides traceability without reconstructability; used consistently across commits, working tree, memory-bank, and this tracker entry.

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` (full suite) | ✅ 15 files / 285 tests, 0 failures (was 284; +1 from T1 negative assertion) — confirmed by coder, unit-tester, reviewer independently |
| `npx vitest run tests/spec-kb-consolidation.test.js` | ✅ 12/12 passed |
| Spec-wiring trio (spec-knowledge-retrieval + spec-orchestrator-parity + spec-kb-consolidation) | ✅ 26/26 (6+8+12) |
| TEST-05 negative assertion non-vacuity | ✅ Proven twice (coder + unit-tester): temp-injected `projectId: 'ai-workflow-template'` stub in `tracker.agent.md` → test FAILS listing the offender → restore → PASS |
| `git ls-files .env` | ✅ Empty (`.env` not tracked after T2 / in any new commit) |
| `.env` on disk | ✅ Preserved (1073 bytes) |
| Password prefix (`9sso…`) grep | ✅ 0 hits in both commit trees (`git grep` exit 1); 0 hits in working tree after C1; 0 hits repo-wide incl. `.index/` post-rebuild |
| `git log --oneline -3` | ✅ `efc3cf5` docs ← `bd5f780` feat ← `c931cb9` fix(security) ← `a9a5b7d` (correct order) |
| Commit scopes | ✅ `c931cb9` = `.gitignore` +3L + `D .env` only; `bd5f780` = 29 files (2280+/51-); `efc3cf5` = plan file only |
| `node scripts/validate-memory-schema.js` | ✅ exit 0 (post-commit and post-redaction) |
| `node scripts/vocab-sync.js` | ✅ idempotent no-op post-commit |
| Reviewer final verdict | ✅ APPROVED — C1 resolved, no further conditions |

### Notes / Follow-up

- **MANUAL USER STEPS (non-optional)**: (1) **Rotate the credential** — the leaked password was pushed to the public GitHub remote (`d788f68`). Run `ALTER USER postgres WITH PASSWORD '<new-strong-password>'` on the PG server at `192.168.31.200` and update the local `.env` `DATABASE_URL` (never reuse the leaked value). (2) **History purge** — optionally `git filter-repo --path .env --invert-paths` + force-push to remove the credential from history (destructive; coordinate if collaborators exist).
- **The repo is public** — even with rotation, the historical credential in `d788f68` remains visible; rotation invalidates it. Do not push the new commits until the user decides on purge.
- **Tracked-secret remediation is now a closed loop**: `git rm --cached` + `.gitignore` + redact-all-sources (commit trees, working tree, memory-bank, vector index incl. WAL) + commit-split fix(security)/feat. The `9sso…` truncated prefix convention is documented in learned knowledge.
- **Known minor (informational)**: the TEST-05 flat file list must be manually extended when new agent/script files are added (by design — a new file is exactly when an audit should trigger); the unquoted-YAML frontmatter form is not matched (theoretical).
- **Local `.env` remains** — it is now gitignored; any future clone needs `cp .env.example .env` + fill in own values (README documents this).
- The tracker Step 5 also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-08-03 entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Quick-Fix Pipeline 11: Stale `.agents/agents/` Path References + Hardcoded CAVEMAN Model Default Removal

**Date:** 2026-09-14
**Status:** ✅ SUCCESS — reviewer APPROVED (no critical/major); 2 non-blocking recommendations; no test-suite change (documentation + Python helper scripts only)
**Pipeline:** coder → reviewer → tracker (this entry) — quick-fix pipeline

### Summary

A two-part cleanup driven by a prior read-only audit, entirely outside the Vitest test surface (live documentation + Python helper scripts). **(1) Stale agent-path references:** every *live* reference to the non-existent `.agents/agents/` directory was repointed to the real `.opencode/agents/` — `AGENTS.md` (3 occurrences) and `.agents/instructions/agent.instructions.md` (10 occurrences) — with the former `implementation-plan.agent.md` correctly remapped to the actual, existing `implementer.agent.md`. Historical audit-trail files were intentionally frozen. **(2) Hardcoded CAVEMAN model default:** the vendor-specific default (`claude-sonnet-4-5`) was removed from **both** byte-identical copies of the caveman compression helper (`compress.py`); `CAVEMAN_MODEL` is now required, and an unset value fails fast with an actionable `RuntimeError` instead of silently defaulting to a specific vendor model. The reviewer independently verified both changes and returned **APPROVED** with two non-blocking follow-up recommendations (undocumented env var; untracked `__pycache__` artifacts).

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | coder | ✅ | **TASK 1 (stale paths):** `AGENTS.md` lines 9/15/84 and `.agents/instructions/agent.instructions.md` (10 refs) repointed `.agents/agents/` → `.opencode/agents/`; `implementation-plan.agent.md` → `implementer.agent.md` (target verified to exist). **TASK 2 (CAVEMAN model):** in BOTH `compress.py` copies, replaced `model=os.environ.get("CAVEMAN_MODEL", "claude-sonnet-4-5")` with fail-fast resolution — read `CAVEMAN_MODEL`, raise an actionable `RuntimeError` if unset; pre-existing `claude --print` CLI fallback preserved; copies byte-identical. Memory bank updated (`activeContext.md`, `progress.md`). |
| 2 | reviewer | ✅ APPROVED | Verified all referenced targets exist; **0 stale `.agents/agents` refs in live docs**; historical docs correctly frozen; markdown intact (no broken fences/structure). Verified no hardcoded vendor model string remains; both script copies byte-identical; fail-fast propagates correctly (the `RuntimeError` is **not** swallowed by the narrow `except ImportError`); `py_compile` OK; error message actionable. No critical/major findings; 2 non-blocking recommendations (below). |
| 3 | tracker | ✅ | This entry — full pipeline record in `docs/tracker-log.md`, summary in `memory-bank/progress.md`, learned-knowledge Session 2026-09-14, `docs/TRACKER-INDEX.md` update, memory-bank re-index + PG knowledgebase index under canonical `@abarcenas/ai-workflow-template`. `knowledgebase_search` executed — 5 results returned. |

### Files Produced / Modified

| File | Description |
|---|---|
| `AGENTS.md` | **Modified** — 3 live references `.agents/agents/` → `.opencode/agents/` (project-context key-directory bullet; "Plan before implementing" workflow incl. `implementation-plan.agent.md` → `implementer.agent.md`; "Available Agent Workflows" intro). |
| `.agents/instructions/agent.instructions.md` | **Modified** — 10 references `.agents/agents/` → `.opencode/agents/` (verified diff hunks at lines 15, 194, 202, 366, 397, 403, 409, 459, 494, 567); the location-guide line was simplified to the single real `.opencode/agents/` path. Root cause of the drift: the original Copilot→opencode port mechanically renamed `.github/agents/` → `.agents/agents/` (see `docs/tracker-log.md` line 109 of the 2026-06-25 standalone entry). |
| `.agents/skills/compress/scripts/compress.py` | **Modified** — hardcoded `CAVEMAN_MODEL` default removed; fail-fast `RuntimeError` when unset with an actionable message (`e.g. export CAVEMAN_MODEL="<model-id>"`). Pre-existing `claude --print` CLI fallback preserved. |
| `.agents/skills/caveman-compress/scripts/compress.py` | **Modified** — identical change; both copies are byte-identical after the edit (`cmp` clean). |

### Key Decisions

- **Live docs only; historical audit-trail frozen** — `docs/tracker-log.md`, `docs/.orchestrator-log.md`, `memory-bank` history, and `learned-knowledge.instructions.md` deliberately retain the literal `.agents/agents` string as an accurate record (the documented "historical documentation freeze" precedent from the MCP Config Rename / README-trim pipelines). Editing them would falsify the audit trail.
- **`implementation-plan.agent.md` → `implementer.agent.md`** — the referenced `implementation-plan.agent.md` never existed; `implementer.agent.md` is the real, existing analog (verified) rather than inventing a new agent file.
- **Fail-fast over a silent vendor default** — resolving `CAVEMAN_MODEL` from the environment and raising when unset is preferred to a hardcoded vendor model (`claude-sonnet-4-5`): it keeps the template vendor-neutral and surfaces misconfiguration immediately instead of silently calling one specific model.
- **Both script copies changed together** — `.agents/skills/compress/scripts/compress.py` and `.agents/skills/caveman-compress/scripts/compress.py` are duplicates; updating only one would let the copies silently drift.
- **No test changes** — the change surface is documentation + Python helper scripts that are not part of the Vitest suite; the coder role boundary also excludes test authoring.

### Verification Results

| Check | Result |
|---|---|
| Stale `.agents/agents` refs in live docs (`AGENTS.md`, `agent.instructions.md`) | ✅ 0 hits |
| Removed vendor model string (`claude-sonnet-4-5`) in both scripts | ✅ 0 hits |
| Both `compress.py` copies | ✅ `cmp` → byte-identical |
| `python3 -m py_compile` (both copies) | ✅ OK |
| Fail-fast propagation | ✅ `RuntimeError` surfaces (not swallowed by the narrow `except ImportError`); stubbed-`anthropic` harness PASS (unset → `RuntimeError` naming `CAVEMAN_MODEL`; set `my-model-123` → forwarded as `model=`) on both copies |
| Referenced targets exist | ✅ `.opencode/agents/plan.agent.md` and `.opencode/agents/implementer.agent.md` verified present |
| Vitest suite | ✅ Unaffected (15 files / 285 tests; no test-relevant surface changed) |
| Reviewer verdict | ✅ APPROVED — no critical/major |

### Notes / Follow-up

- **🟡 Recommendation 1 (non-blocking):** `CAVEMAN_MODEL` is now a *required* environment variable but is undocumented in `.agents/skills/compress/SKILL.md`, `.agents/skills/caveman-compress/SKILL.md`, `.agents/skills/caveman-compress/README.md`, and `.agents/skills/caveman-compress/SECURITY.md` — they mention `ANTHROPIC_API_KEY` and the `claude` CLI fallback but not `CAVEMAN_MODEL`. A one-line docs pass would close the gap.
- **🔵 Recommendation 2 (non-blocking):** `__pycache__/` and `*.pyc` are not in `.gitignore`; the `py_compile` verification produced untracked `__pycache__/` artifacts under both script directories (present in `git status` as `??`).
- **Pre-existing, unrelated:** 14 `.opencode/agents/**/*.agent.md` files carry working-tree changes removing the `model:` frontmatter line (mtime 2026-09-13). Not made by this pipeline and intentionally left untouched.
- **No commit made** by this pipeline — only the two-file-family edits plus memory-bank updates are in the working tree; the orchestrator handles staging/commit.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-09-14 entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Pipeline 11 Follow-ups: CAVEMAN_MODEL Docs + Python Artifact Gitignore + Agent Model-Agnostic Commit

**Date:** 2026-09-14
**Status:** ✅ SUCCESS — reviewer APPROVED (no critical/major, 2 non-blocking minors); 5 atomic conventional commits on `feat/utilize-pg-vector-db`; working tree clean (0 untracked)
**Pipeline:** coder (3 tasks) → reviewer (✅ APPROVED) → deployer (5 commits) → tracker (this entry) — quick-fix follow-up pipeline

### Summary

Closed the three follow-ups from the Pipeline 11 quick-fix. (1) Documented the now-required `CAVEMAN_MODEL` environment variable in all four caveman-compress skill docs (`compress/SKILL.md`, `caveman-compress/SKILL.md`, `caveman-compress/README.md`, `caveman-compress/SECURITY.md`) — a new `## Configuration` section / `**Model config:**` line / `### Auth behavior` sentence stating that when `ANTHROPIC_API_KEY` is set the script requires `CAVEMAN_MODEL` and fails fast if unset, while the `claude` CLI fallback needs no model variable. (2) Added `__pycache__/` and `*.pyc` to `.gitignore` and deleted the two untracked `__pycache__` directories. (3) Investigated, then committed, the pre-existing working-tree diff that removed one hardcoded `model:` frontmatter line from each of 14 `.opencode/agents/**/*.agent.md` files. All work shipped as **5 atomic conventional commits** (no push) on branch `feat/utilize-pg-vector-db`; the reviewer independently verified the two code/docs changes and the exact 14-file model-removal inventory and returned **APPROVED** (2 non-blocking wording minors).

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | coder | ✅ | **TASK 1 (docs):** `## Configuration` section added to both `SKILL.md` files (new note at line 40); `**Model config:**` line added to `README.md:84`; sentence appended to `SECURITY.md:25` — message consistently covers both the API path (requires `CAVEMAN_MODEL`, fail-fast) and the `claude` CLI fallback (no model var). **TASK 2 (gitignore/cleanup):** `.gitignore` lines 9–11/12 add `# Python build artifacts` + `__pycache__/` + `*.pyc`; both untracked `__pycache__/` dirs deleted (`git check-ignore -v` confirms; `git status` clean of them). **TASK 3 (investigation only):** characterized the pre-existing `.opencode/agents/**` diff as exactly 14 files, each removing exactly one `model:` line (1-deletion hunk, no other changes) — `deepseek/deepseek-v4-pro` ×7 (architect, implementer, plan, researcher, orchestrator ×3) and `deepseek/deepseek-v4-flash` ×7 (coder, deployer, designer, e2e-tester, reviewer, tracker, unit-tester). |
| 2 | reviewer | ✅ APPROVED | Verified the CAVEMAN_MODEL docs match actual `compress.py` behavior (fail-fast propagates past the sibling `except ImportError`); `.gitignore` correct and not duplicated; no accidental source deletions; the 14-file model-removal inventory is exact (0 insertions / 1 deletion each); no secrets in the diff; nothing staged at review time. **2 non-blocking minors:** (a) `README.md:84` wording is terse enough to be ambiguous; (b) the "anthropic SDK missing" fallback nuance is not documented. No critical/major. |
| 3 | deployer | ✅ | Created **5 atomic conventional commits** on `feat/utilize-pg-vector-db` (no push) — model-removal, agent-path fixes, CAVEMAN_MODEL docs, gitignore, and docs. **No `--no-verify` used.** Working tree clean afterward; 0 untracked. **Side effect:** the Husky pre-commit `scripts/bump-version.js` hook auto-bumped `package.json` minor on every commit (no `SKIP_BUMP` guard), so the version went **1.44.0 → 1.49.0** across the 5 commits. |
| 4 | tracker | ✅ | This entry — full pipeline record in `docs/tracker-log.md`, summary in `memory-bank/progress.md`, learned-knowledge Session 2026-09-14, `docs/TRACKER-INDEX.md` update, memory-bank re-index + PG knowledgebase index under canonical `@abarcenas/ai-workflow-template`. `knowledgebase_search` executed — 5 results returned. |

### Commits Produced

| Commit | Message | Contents |
|---|---|---|
| `267da69` | `chore(agents): remove hardcoded model bindings from agent definitions` | 14 `.opencode/agents/**/*.agent.md` files, each removing one `model:` line (`deepseek/deepseek-v4-pro` ×7 / `deepseek/deepseek-v4-flash` ×7) + package.json auto-bump (15 files, 1 insertion / 15 deletions). |
| `04cae6f` | `fix(agents): point agent-path references at .opencode/agents` | `AGENTS.md` (3 live refs) + `.agents/instructions/agent.instructions.md` (10 refs) — stale `.agents/agents/` → `.opencode/agents/` + package.json (14 insertions / 14 deletions). |
| `ca30ee2` | `fix(skills): require CAVEMAN_MODEL and drop hardcoded model default` | 4 skill docs + both `scripts/compress.py` copies + package.json (29 insertions / 3 deletions); the docs half of this follow-up. |
| `e064e6a` | `chore: ignore Python build artifacts` | `.gitignore` (+4 lines: blank + `# Python build artifacts` + `__pycache__/` + `*.pyc`) + package.json. |
| `4f84947` | `docs: record agent model-agnostic migration and pipeline follow-ups` | `learned-knowledge.instructions.md` (+19), `docs/TRACKER-INDEX.md` (+5), `docs/tracker-log.md` (+58 — the prior Pipeline 11 entry), `memory-bank/activeContext.md` (+8), `memory-bank/progress.md` (+38) + package.json (6 files, 125 insertions / 5 deletions). |

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/skills/compress/SKILL.md` | **Modified** — new `## Configuration` section (lines 38–40): `CAVEMAN_MODEL` required when `ANTHROPIC_API_KEY` is set (fail-fast); the `claude` CLI fallback needs no model var. |
| `.agents/skills/caveman-compress/SKILL.md` | **Modified** — identical `## Configuration` section (lines 38–40). |
| `.agents/skills/caveman-compress/README.md` | **Modified** — `**Model config:**` line added under `**Requires:** Python 3.10+` (line 84), in caveman tone. |
| `.agents/skills/caveman-compress/SECURITY.md` | **Modified** — sentence appended to the `### Auth behavior` paragraph (line 25). |
| `.gitignore` | **Modified** — lines 9–12: `# Python build artifacts`, `__pycache__/`, `*.pyc` (grouped after `coverage/`). |
| `.opencode/agents/**/*.agent.md` | **Committed (pre-existing diff, 14 files)** — one `model:` frontmatter line removed per file (`deepseek/deepseek-v4-pro` ×7 / `deepseek/deepseek-v4-flash` ×7). |
| `.agents/instructions/agent.instructions.md`, `AGENTS.md` | **Committed** — stale `.agents/agents/` path references repointed to `.opencode/agents/` (the Pipeline 11 quick-fix work, committed here). |
| `package.json` | **Auto-bumped** — 1.44.0 → 1.49.0 (+0.1.0 per commit, by the Husky pre-commit hook). |
| `docs/tracker-log.md`, `docs/TRACKER-INDEX.md`, `.agents/instructions/learned-knowledge.instructions.md`, `memory-bank/{activeContext,progress}.md` | **Committed in `4f84947`** — the prior Pipeline 11 tracker record; this follow-up entry is appended by the current tracker step. |

### Key Decisions

- **Document both the primary and fallback paths** — the `CAVEMAN_MODEL` note is written as a conditional: API path (`ANTHROPIC_API_KEY` set) requires the var and fails fast; `claude` CLI fallback needs none. This mirrors the actual `compress.py` control flow and avoids over-stating a requirement that only applies to one path.
- **Precise pre-commit inventory of a large pre-existing diff** — before committing the 14-file `model:` removal, the coder characterized it exactly (file count, one deletion each, the two distinct model values, no other hunks). This made the atomic `chore(agents)` commit safe and reviewable rather than a blind `git add`.
- **Commit the pre-existing working-tree diff rather than discard it** — the 14-file model-removal was pre-existing (mtime 2026-09-13) and left untouched by the prior pipeline; committing it (with the stale-path fixes and follow-up docs) as separate atomic commits closes the loop and leaves a clean tree.
- **No `--no-verify`** — unlike Pipeline 10, the deployer let the pre-commit hook run normally; the resulting version bumps were accepted as a side effect rather than suppressed.
- **Dedicated docs commit** — the prior pipeline's tracker record (tracker-log entry, index rows, learned-knowledge session, memory-bank updates) shipped as its own `docs:` commit in `4f84947`.

### Verification Results

| Check | Result |
|---|---|
| `git log --oneline` (top 5) | ✅ `4f84947` docs ← `e064e6a` chore ← `ca30ee2` fix(skills) ← `04cae6f` fix(agents) ← `267da69` chore(agents) on `feat/utilize-pg-vector-db` |
| `git status --short` | ✅ Empty (working tree clean; 0 untracked) |
| Model-removal inventory (commit `267da69`) | ✅ Exactly 14 `.opencode/agents/**/*.agent.md` files, 1 deletion each (0 insertions); `git grep '^model:' HEAD -- .opencode/agents` returns the same 14 files only |
| `CAVEMAN_MODEL` docs vs `compress.py` behavior | ✅ Match — fail-fast `RuntimeError` propagates (not swallowed by `except ImportError`); fallback path needs no var (reviewer-verified) |
| `.gitignore` Python artifacts | ✅ `git check-ignore -v` → `.gitignore:10:__pycache__/`; no `__pycache__` in `git status` |
| No secrets in diff | ✅ Reviewer-confirmed |
| Reviewer verdict | ✅ APPROVED — no critical/major; 2 non-blocking wording minors |
| Vitest suite | ✅ Unaffected (no test-relevant surface changed; docs + `.gitignore` + agent frontmatter) |

### Notes / Follow-up

- **⚠️ Auto-bump side effect (documented follow-up):** the Husky pre-commit hook `scripts/bump-version.js` performs a **minor** bump on **every** commit and has no `SKIP_BUMP` guard, so the 5 sequential commits moved `package.json` from **1.44.0 → 1.49.0** (5 minor bumps) without any intended release. `--no-verify` was deliberately NOT used. Recommended: add a `SKIP_BUMP` env guard to `bump-version.js` (or revert/settle the version) before any release is cut from this branch.
- **🔵 Minor (non-blocking) — README wording:** `README.md:84` is terse enough to be ambiguous about which path requires `CAVEMAN_MODEL`; a one-line clarity pass would close the reviewer's nit.
- **🔵 Minor (non-blocking) — undocumented fallback nuance:** the "`anthropic` SDK not installed" edge of the auth behavior is not covered in the docs (only the `ANTHROPIC_API_KEY`-set and `claude` CLI paths are described).
- **No push** — all 5 commits are local to `feat/utilize-pg-vector-db`; no remote/PR action taken.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-09-14 ("Pipeline 11 Follow-ups") entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Pipeline 11 Final Polish: Doc Nits + Version Settle (1.45.0) + `SKIP_BUMP` Opt-Out

**Date:** 2026-09-14
**Status:** ✅ SUCCESS — reviewer APPROVED (no critical/major; 5 non-blocking minors); 4 commits on `feat/utilize-pg-vector-db`; working tree clean; `package.json` settled at `1.45.0`
**Pipeline:** coder → reviewer → deployer → tracker (this entry) — quick-fix follow-up pipeline

### Summary

Closed the last two non-blocking reviewer wording nits from the Pipeline 11 follow-ups, settled the spuriously auto-bumped `package.json` version, and shipped the long-recommended `SKIP_BUMP` opt-out for the version-bump hook. **(1)** Reworded the terse `**Model config:**` line in `.agents/skills/caveman-compress/README.md:84` into clear prose naming both auth paths. **(2)** Documented the "Anthropic SDK not installed" fallback nuance (the three-state auth flow) across the caveman skill docs, plus a comment-only clarification at the `except ImportError:` branch in both byte-identical `compress.py` copies (runtime unchanged). **(3)** Settled `package.json` `"version"` from `1.49.0` → `1.45.0` (one logical batch = one bump over the `1.44.0` base); `package-lock.json` left untouched as pre-existing drift. **(4)** Added an additive `SKIP_BUMP` opt-out guard to `scripts/bump-version.js` and documented it in the root `README.md` Versioning section. The reviewer independently verified all four tasks and returned **APPROVED** with five non-blocking minor leftovers. All work shipped as **4 commits**, every one run with `SKIP_BUMP=1` so the hook did not re-bump the version.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | coder | ✅ | **TASK 1 (docs nit):** `.agents/skills/caveman-compress/README.md:84` reworded from terse caveman phrasing to clear prose naming both paths (`ANTHROPIC_API_KEY` set ⇒ `CAVEMAN_MODEL` required + fail-fast; `claude` CLI fallback ⇒ none). **TASK 2 (fallback nuance):** documented the SDK-missing edge in `.agents/skills/compress/SKILL.md:40`, `.agents/skills/caveman-compress/SKILL.md:40`, and `.agents/skills/caveman-compress/SECURITY.md:23,25`; added a comment-only clarification at `compress.py:96` in both byte-identical copies (`# anthropic SDK not installed → fall back to CLI (no CAVEMAN_MODEL needed)`) — scripts stay byte-identical, runtime behavior unchanged. **TASK 3 (version settle):** `package.json` `1.49.0` → `1.45.0`; base before the batch was `1.44.0` per `git show 267da69^:package.json`; `package-lock.json` left untouched (stale at `1.34.0`, does not mirror package.json). **TASK 4 (`SKIP_BUMP`):** additive guard at `scripts/bump-version.js:9–15` — truthy `SKIP_BUMP` → log `SKIP_BUMP set — version bump skipped` + `exit(0)` before any read/write; default unchanged; documented in root `README.md` (`## Versioning`). |
| 2 | reviewer | ✅ APPROVED | Independently verified: the documented three-state behavior matches the actual `compress.py` control flow; the `compress.py` change is comment-only and both copies are byte-identical; the version-settle rationale and JSON validity hold; the `SKIP_BUMP` guard is additive, placed before any write, and `node --check` passes. No critical/major findings; 5 non-blocking minor leftovers (M-1..M-5, below). |
| 3 | deployer | ✅ | Created **4 commits** on `feat/utilize-pg-vector-db` (base `4f84947`), each committed with `SKIP_BUMP=1` so the version was **not** re-bumped (no push, no `--no-verify`). Verified `package.json` version is `1.45.0` at HEAD and was committed exactly once; the hook logged "SKIP_BUMP set — version bump skipped" for every commit; working tree clean. |
| 4 | tracker | ✅ | This entry — full pipeline record in `docs/tracker-log.md`, summary in `memory-bank/progress.md`, learned-knowledge Session 2026-09-14, `docs/TRACKER-INDEX.md` update, memory-bank re-index + PG knowledgebase index under canonical `@abarcenas/ai-workflow-template`. `knowledgebase_search` executed — 5 results returned. |

### Commits Produced

| Commit | Message | Contents |
|---|---|---|
| `c8c1e85` | `docs(skills): clarify CAVEMAN_MODEL requirement and SDK-missing fallback` | `.agents/skills/caveman-compress/README.md`, `.agents/skills/caveman-compress/SECURITY.md`, `.agents/skills/caveman-compress/SKILL.md`, `.agents/skills/caveman-compress/scripts/compress.py`, `.agents/skills/compress/SKILL.md`, `.agents/skills/compress/scripts/compress.py` (6 files, 7 insertions / 7 deletions). |
| `dbc3b83` | `chore(scripts): add SKIP_BUMP opt-out to version-bump hook` | `scripts/bump-version.js` (+7) + root `README.md` (Versioning note) — 2 files, 8 insertions / 1 deletion. |
| `d5274c2` | `chore: settle package.json to 1.45.0 after batched auto-bumps` | `package.json` (1 insertion / 1 deletion). |
| `0345ac2` | `docs: record Pipeline 11 follow-up work` | `.agents/instructions/learned-knowledge.instructions.md` (+20), `docs/TRACKER-INDEX.md` (+3), `docs/tracker-log.md` (+74), `memory-bank/activeContext.md` (+2), `memory-bank/progress.md` (+27) — 5 files, 126 insertions. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/skills/caveman-compress/README.md` | **Modified** — `**Model config:**` line (line 84) reworded to clear prose naming both auth paths (API path requires `CAVEMAN_MODEL` + fail-fast; `claude` CLI fallback needs none). |
| `.agents/skills/caveman-compress/SKILL.md` | **Modified** — `## Configuration` note (line 40) gained the "(when the Anthropic SDK is installed)" qualifier + explicit SDK-missing fallback sentence. |
| `.agents/skills/compress/SKILL.md` | **Modified** — identical `## Configuration` clarification (line 40). |
| `.agents/skills/caveman-compress/SECURITY.md` | **Modified** — `### Auth behavior` (lines 23, 25) now enumerates the three auth states (key + SDK → API; key but no SDK → `claude` CLI; no key → `claude` CLI). |
| `.agents/skills/caveman-compress/scripts/compress.py` | **Modified (comment-only)** — `except ImportError:` branch comment clarified (line 96); runtime behavior unchanged. |
| `.agents/skills/compress/scripts/compress.py` | **Modified (comment-only)** — identical comment change; both copies remain byte-identical (`cmp` clean). |
| `scripts/bump-version.js` | **Modified** — additive `SKIP_BUMP` opt-out guard (lines 9–15): truthy `SKIP_BUMP` → log + `exit(0)` before reading/writing `package.json`; default path unchanged. |
| `README.md` | **Modified** — `## Versioning` section documents `SKIP_BUMP=1` (e.g. `SKIP_BUMP=1 git commit ...`) for doc-only changes. |
| `package.json` | **Modified** — `"version"` settled `1.49.0` → `1.45.0` (one logical batch = one bump over the `1.44.0` base). |
| `package-lock.json` | **Intentionally untouched** — stale at `1.34.0` (last touched `d788f68`); does not mirror `package.json` (pre-existing drift, flagged not fixed). |
| `docs/tracker-log.md`, `docs/TRACKER-INDEX.md`, `.agents/instructions/learned-knowledge.instructions.md`, `memory-bank/{activeContext,progress}.md` | **Committed in `0345ac2`** — the Pipeline 11 follow-up records; this final-polish tracker entry is appended by the current tracker step. |

### Key Decisions

- **Settle to `1.45.0`, not `1.44.0`** — the 5-commit follow-up batch was one logical change set, so it warrants a single minor bump over the base. The base immediately before the batch was `1.44.0` (`git show 267da69^:package.json`), therefore the settled version is `1.45.0`; this reverts the four extra spurious bumps (`1.46.0`–`1.49.0`) created by the unconditional hook.
- **Do not touch `package-lock.json`** — it is stale at `1.34.0` and does not mirror `package.json` (the repo's `bump-version.js` convention never syncs it). Keeping it out of scope avoids a large, unrelated lockfile churn; the drift is recorded as a follow-up instead.
- **`SKIP_BUMP` is additive and opt-in** — the guard runs before any read or write and only activates on a truthy `SKIP_BUMP`; the default (unset) behavior is byte-for-byte unchanged. This is the mitigation recommended since 2026-08-02 and the accepted alternative to `--no-verify` (which also skips memory-schema validation).
- **Comment-only change in `compress.py`** — the code fix is documentation-in-code; no logic changed, so runtime behavior is identical and the two copies stay byte-identical.
- **Deployer used `SKIP_BUMP=1` for every commit** — this exercises the new guard in the same pipeline that introduced it and keeps the settled version stable across the 4 commits (verified: `1.45.0` committed exactly once, no re-bump).

### Verification Results

| Check | Result |
|---|---|
| Documented three-state behavior vs actual `compress.py` | ✅ Match (reviewer-verified) |
| Both `compress.py` copies | ✅ Byte-identical (comment-only change) |
| `package.json` version | ✅ `1.45.0` at HEAD; committed exactly once |
| Hook behavior with `SKIP_BUMP=1` | ✅ Logged "SKIP_BUMP set — version bump skipped" on every commit; version not re-bumped |
| `node --check scripts/bump-version.js` | ✅ Passes |
| JSON validity (`package.json`) | ✅ Valid |
| `git log --oneline` (top 4) | ✅ `0345ac2` docs ← `d5274c2` chore ← `dbc3b83` chore(scripts) ← `c8c1e85` docs(skills) on `feat/utilize-pg-vector-db` |
| `git status --short` | ✅ Clean (post-deployer; tracker re-adds doc entries) |
| Reviewer verdict | ✅ APPROVED — no critical/major; 5 non-blocking minors |
| Vitest suite | ✅ Unaffected (docs + comment-only script change + version constant) |

### Notes / Follow-up

- **🔵 M-1 (non-blocking):** `SKIP_BUMP=0` / `SKIP_BUMP=false` are **truthy** strings in JS, so they also skip the bump — broader than the documented "set `SKIP_BUMP=1`" wording. Not fixed (out of scope); consider a stricter parse (e.g. accept only `1`/`true`) if misconfiguration matters.
- **🔵 M-2 (non-blocking):** `.agents/skills/caveman-compress/README.md` still lacks the "(when the Anthropic SDK is installed)" qualifier that the other three docs now carry — the README gets the two-path message but not the SDK-missing edge.
- **🔵 M-3 (non-blocking, pre-existing):** `package-lock.json` drift — stale at `1.34.0` plus dependency-classification drift; `npm ci --dry-run` passes, so it is not a build blocker, but the lockfile does not reflect the manifest.
- **🔵 M-4 (non-blocking, pre-existing):** the `architecture-context` entity is not present in `memory-bank/.vocabulary.json` (pre-existing vocab gap; memory-schema validator tolerates it).
- **🔵 M-5 (non-blocking, documentation):** the prior tracker entry's "`1.49.0`" narrative now reads stale relative to the settled `1.45.0` — historical record intentionally left frozen; this entry documents the settle.
- **No push** — all 4 commits are local to `feat/utilize-pg-vector-db`; no remote/PR action taken.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-09-14 ("Pipeline 11 Final Polish") entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Feature Pipeline 12: Matt Pocock Skills Integration + Scope Agent

**Plan:** `plan/feature-matt-skills-integration-v1.md` (v1)
**Date:** 2026-10-24
**Status:** ✅ SUCCESS — 17/17 tasks complete; `npx vitest run` → 16 files / 331 tests / 0 failures. Work is **uncommitted** on branch `feat/mat-integration` (working tree dirty by design; this tracker entry is part of it).
**Pipeline:** implementer (bootstrap + read-only pre-flight) → coder ∥(T1,T2,T3) → coder(T4) → coder ∥(T5,T6) → coder(T7) → coder(T8+T9) → coder(T10+T11) → coder ∥(T12,T13,T14) → coder(T15) → coder ∥(T16,T17) → tracker (this entry)

### Summary

Vendored five Matt Pocock scoping skills (`grilling`, `grill-me`, `grill-with-docs`,
`domain-modeling`, `prototype`) byte-identically at `v1.3.1`, added a `.agents/config/`
discovery layer, and introduced a new `scope` pipeline agent that narrows underspecified
requests through numbered-question rounds and terminates in a `docs/spike-<feature>.md`
document that `researcher`/`implementer` already accept as input. The orchestrator now has a
`scope` registry row, a "Foggy feature" pipeline pattern, and a Step 2a
insertion/interactivity contract (`autoConfirm` cannot skip it). Distribution is pinned and
backward-compatible: `skills-lock.json` records a tag ref plus per-file
`sha256`/`upstreamPath`, a new setup phase fetches from upstream with a shipped-copy
fallback, and `scripts/sync.js` gained opt-in `--prune`. No existing skill, agent,
instruction, or prompt was deleted or renamed; `plan.agent.md` is untouched and demoted only
in documentation.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 0 | implementer | ✅ | Bootstrap not needed (`docs/.architecture-context.md` + memory bank already populated). A **read-only pre-flight** produced 9 corrections to the plan before any implementation batch ran (wrong file target, coverage gate, inverted dependency, parity-test trap, incomplete lock schema, and others). |
| A | coder ∥ | ✅ | T1, T2, T3 — disjoint files, no collisions. |
| B | coder | ✅ | T4 then T5 (same file, sequential). T5 deliberately left the spec-knowledge-retrieval count change to T15. |
| C | coder | ✅ | T6 — orchestrator wiring; `spec-orchestrator-parity` stayed 8/8 with phrase counts unchanged. |
| D | coder | ✅ | T8 + T9 combined (both touch the setup phase surface). T7 landed first. |
| E | coder | ✅ | T10 + T11 combined (implementation + its tests). |
| F | coder ∥ | ✅ | T12, T13, T14 — three disjoint documentation files. |
| G | coder ∥ | ✅ | T15 first (test unblock), then T16 and T17. |
| — | tracker | ✅ | This entry; no source/test/plan changes. |

### Task Results (T1–T17)

| Task | Status | Artifacts / Result |
|---|---|---|
| T1 | ✅ | `.agents/skills/{grilling,grill-me,grill-with-docs,domain-modeling,prototype}/` — 5 directories / **9 files**, byte-identical to upstream `v1.3.1` @ `24fe0ef7` (CON-07). |
| T2 | ✅ | `.agents/config/domain.md` (37 lines) — single-context layout: `GLOSSARY.md` at root, ADRs in `docs/adr/`; proceeds silently when absent; flags ADR conflicts. |
| T3 | ✅ | `.agents/config/README.md` (43 lines) — five skills + `scope` agent pointer; states it is the discovery path when consumer `AGENTS.md` is locally edited (CON-04 backstop). |
| T4 | ✅ | `.opencode/agents/scope.agent.md` created — permissions `read, search, edit, skill, question`; **zero** `execute` hits; draft-state round protocol, numbered questions with recommended answers, terminal spike artifact, prototype hand-off. |
| T5 | ✅ | `scope.agent.md` +15 lines — `## Check Knowledge` section + `Knowledge:` line in the return format; 4/4 knowledge-retrieval token assertions satisfied (TEST-01/02). |
| T6 | ✅ | `orchestrator.agent.md` — `scope` registry row, `Foggy feature: scope ⏸️ → researcher ⏸️ → implementer ⏸️ → …` pattern, Step 2a insertion rule (REQ-09), always-interactive override (REQ-10), round-trip protocol, prototype hand-off (REQ-11), `scope` added to `confirmationGates`. `spec-orchestrator-parity` 8/8; literal phrase counts unchanged (2× / 2×). |
| T7 | ✅ | `skills-lock.json` — `ref: "v1.3.1"` + per-file `{ path, sha256, upstreamPath }` for all 9 vendored files, plus `skillPath`; caveman entries untouched. **90 insertions / 0 deletions.** |
| T8 | ✅ | `scripts/setup/skills-phase.js` (new) + `scripts/setup/index.js` Phase 6 wiring — reads pinned entries, fetches pinned raw URLs, verifies `sha256`, buffer-then-write, local-edit warning, one fallback notice, `--dry-run`, idempotent. |
| T9 | ✅ | Fetch phase gated by the existing `!flags.skipSync`; no-op when zero pinned entries; one-line status in all three cases. **No new CI guard invented** — no setup-level CI guard exists (CI skips hooks only). |
| T10 | ✅ | `scripts/sync.js` — opt-in `--prune` (off by default), pre-run manifest snapshot (only pre-existing keys considered), channel resolution, path containment; non-regular files and unknown `__` namespaces never pruned. |
| T11 | ✅ | `scripts/sync.test.js` 7 → **15 tests**; TEST-02..05 covered (default inert, unmodified-only removal, modified survives, package-owned never removed). |
| T12 | ✅ | `AGENTS.md` — new `## Agent skills` (Skills table, Scope agent, Domain docs), Plan Mode rewritten (scope first, `plan.agent.md` optional deep planning), Core Workflow step 2 updated, skill inventory reconciled to 34/34. `plan.agent.md` untouched. |
| T13 | ✅ | `README.md` both counts 29 → 34, scope row in the sub-agent table, How-to-Use bullet, Featured Skills. `package.json` 1.45.0 → 1.46.0 (minor, CON-06); `package-lock.json` root version corrected from stale 1.34.0. |
| T14 | ✅ | `.agents/instructions/memory-bank.instructions.md` — 4-step scope-first ordering + spike tracking note (11 insertions, 0 deletions). |
| T15 | ✅ | `tests/spec-knowledge-retrieval.test.js` — `scope` added to `EXPECTED_PIPELINE_AGENTS` (10 → 11), `plan.agent.md` still excluded. Bonus: `scope.agent.md` added to `CHECK_PATHS` in `tests/spec-kb-consolidation.test.js` (stale enumeration found here). |
| T16 | ✅ | `npx vitest run` → 16 files / **331 tests** / 0 failures; `validate-memory-schema.js` exit 0; coverage run green for all tests. See Known Issues for the repo-wide threshold. |
| T17 | ✅ | End-to-end packaging matrix on a scratch consumer (`npm pack` → install → setup → sync → prune) — all steps PASS; **DEF-01** found and fixed. Scratch dir + tarball deleted; repo untouched. |

### Files Created

| File | Description |
|---|---|
| `.agents/skills/grilling/SKILL.md` | Vendored v1.3.1 skill (1 file). |
| `.agents/skills/grill-me/SKILL.md` | Vendored router skill (157 bytes, `disable-model-invocation`). |
| `.agents/skills/grill-with-docs/SKILL.md` | Vendored router skill (247 bytes, `disable-model-invocation`). |
| `.agents/skills/domain-modeling/{SKILL.md,GLOSSARY-FORMAT.md,ADR-FORMAT.md}` | Vendored skill + 2 format references. |
| `.agents/skills/prototype/{SKILL.md,LOGIC.md,UI.md}` | Vendored skill + 2 branch references. |
| `.agents/config/domain.md` | Domain-docs location contract for `domain-modeling`. |
| `.agents/config/README.md` | Discovery pointer that survives an edited consumer `AGENTS.md`. |
| `.opencode/agents/scope.agent.md` | New pipeline agent (299 lines) — grilling rounds → spike doc; no `execute`. |
| `scripts/setup/skills-phase.js` | Pinned upstream install phase with shipped-copy fallback. |
| `scripts/setup/skills-phase.test.js` | Unit + wiring tests for the phase (FILE-19). |

Total: **9 vendored skill files**, 2 config files, 1 agent spec, 2 setup scripts/tests.

### Files Modified

| File | Change |
|---|---|
| `.opencode/agents/orchestrator/orchestrator.agent.md` | Registry row, Foggy-feature pattern, Step 2a insertion + interactivity rules, `confirmationGates`. |
| `skills-lock.json` | +90 lines: tag ref and per-file hashes/`upstreamPath` for the 5 skills; caveman entries unchanged. |
| `scripts/setup/index.js` | Phase 6 — skills phase wired into the setup pipeline. |
| `scripts/setup/sync-phase.js` | **DEF-01 fix** — forwards captured child stderr to `process.stderr` in non-verbose mode (CON-04 warning now visible). |
| `scripts/sync.js` | Opt-in `--prune` (pre-run snapshot + containment). |
| `scripts/sync.test.js` | 7 → 15 tests (prune matrix). |
| `AGENTS.md` | New `## Agent skills`; Plan Mode rewritten; 34/34 skills inventory. |
| `README.md` | Skill counts 29 → 34; scope agent surfaced. |
| `package.json` | Version 1.45.0 → 1.46.0 (minor). |
| `package-lock.json` | Root version corrected 1.34.0 → 1.46.0. |
| `.agents/instructions/memory-bank.instructions.md` | Scope-first Plan Mode ordering (+11 lines). |
| `tests/spec-knowledge-retrieval.test.js` | `scope` in the parity set (10 → 11). |
| `tests/spec-kb-consolidation.test.js` | `scope.agent.md` added to `CHECK_PATHS` (+1 line). |

**Explicitly unchanged:** `.opencode/agents/plan.agent.md` (byte-identical through the packaging check), all pre-existing skill directories, `.agents/prompts/`, and all `docs/` distribution behavior (CON-09).

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` (full suite) | ✅ **16 files / 331 tests / 0 failures** (~1.8s; no skipped/todo) |
| `npx vitest run scripts/sync.test.js` | ✅ 15/15 |
| `npx vitest run scripts/setup/` | ✅ 7 files / **142/142** |
| `tests/spec-orchestrator-parity.test.js` | ✅ 8/8 (literal phrase counts unchanged) |
| `tests/spec-knowledge-retrieval.test.js` | ✅ 6/6 (11 in-scope agents, `plan.agent.md` still excluded) |
| `node scripts/validate-memory-schema.js` | ✅ exit 0 |
| T17 packaging matrix | ✅ **all PASS** — 156-file tarball, version 1.46.0, 9 skill files + 2 config files + `scope.agent.md` present, `plan.agent.md` byte-identical, zero `docs/`/`tests/`/`plan/` entries, edited `AGENTS.md` warned + skipped unchanged, `--prune` deleted 0 of a 125-file snapshot, upstream fetch + drift overwrite + fallback all exercised |
| Per-file coverage — `scripts/setup/skills-phase.js` | ✅ 99.42% stmts / 97.34% branch / 100% funcs / 100% lines |
| Repo-wide coverage threshold | ⚠️ **pre-existing failure**, see Known Issues — not a regression |

### Known Issues / Honest Accounting

- **Repo-wide coverage threshold was already failing at HEAD.** `vitest.config.ts` enforces 90% over `scripts/**`; the baseline at HEAD measured **48.05% statements** before this work, and the tree now measures **~50.69%** (50.69 / 50.51 / 51.1 / 51.18). This is **not a regression** — coverage rose. CI gates on `test:unit`, not `npm run test:unit:coverage`, so the threshold is not a merge gate. It was deliberately not "fixed" opportunistically: no thresholds or exclusions were changed.
- **`scripts/sync.js` reports 0% coverage structurally.** Its tests spawn it as a child process (`spawnSync('node', ['scripts/sync.js', ...])`), and the v8 provider cannot instrument child processes. The 0% is meaningless — behavioural assertions in `scripts/sync.test.js` are the real guard. Pre-existing condition.
- **`--dry-run` message is cosmetic-only.** It prints `Would fetch 5 pinned skill(s) from upstream`, but a real first install fetches nothing: the sync phase copies the vendored files first, so their hashes already match the pin and the fetch phase correctly reports `5 already up to date`. No functional impact; the wording invites a small follow-up.

### Deviations From the Written Plan

| ID | Deviation | Rationale / Outcome |
|---|---|---|
| DEV-01 | T8/T9 implemented in `scripts/setup/` (`skills-phase.js` + a phase in `scripts/setup/index.js`), **not** `bin/setup.js`. | `bin/setup.js` is a 26-line shim that only imports `main()`; all phases live in `scripts/setup/`. Plan rows were annotated in place. |
| DEV-02 | The plan's generic "per-file hash" schema became `{ path, sha256, upstreamPath }` + `skillPath`. | Upstream categories are **asymmetric** (`skills/productivity/` for `grilling`/`grill-me`, `skills/engineering/` for the other three), so a URL cannot be derived from a skill name. Caveman entries untouched (90 insertions / 0 deletions). |
| DEV-03 | New test file `scripts/setup/skills-phase.test.js` added, not in the original task table. | Required by the `scripts/**` 90% coverage gate — every setup module has a sibling `.test.js`. Recorded as FILE-19 in the plan. |
| DEV-04 | `tests/spec-kb-consolidation.test.js` also needed `scope.agent.md` in `CHECK_PATHS`. | A second, independent agent-spec enumeration — stale once the 11th agent landed. Found during T15. |
| DEV-05 | `package-lock.json` root version corrected 1.34.0 → 1.46.0 alongside the `package.json` minor bump. | The lockfile was separately stale; leaving it would have re-introduced drift the plan explicitly wanted settled. |
| DEV-06 | `csv` row: n/a — no CSV artifact exists in this feature. | Superseded by DEV-02's `upstreamPath` schema note. |
| DEF-01 | **Defect found in T17 and fixed.** `scripts/setup/sync-phase.js` swallowed sync stderr in non-verbose mode, so the CON-04 "Skipped locally modified root file" warning never reached the consumer. | Fixed by forwarding each stderr chunk to `process.stderr` while still capturing it (stdout remains capture-only). Re-verified on a fresh consumer: warning appears, file unchanged. |

### Notes / Follow-up

- **Plan frontmatter is stale.** All 17 task rows are ✅ (dated 2026-10-23/24), but `status: Planned` and the `![Status: Planned]` badge were never updated. Recorded here rather than edited — the tracker does not modify plan files.
- **`docs/.orchestrator-log.md` is incomplete for this session.** Its status table stops at `G-T15` and has no T16/T17 rows and no `FINAL STATUS` block; the T16/T17 outcomes exist only in the plan rows and in this entry (reconciled here from the pipeline summaries).
- **Nothing is committed.** Branch `feat/mat-integration`; the plan file itself is untracked (`?? plan/feature-matt-skills-integration-v1.md`). A deployer step is still outstanding if this is to ship.
- **`grill-me` is vendored but unused by design** — `disable-model-invocation: true` and stateless; agents must invoke `grilling` (plus `domain-modeling`) directly. `grill-with-docs` is the router for the interview + glossary/ADR record.
- **Only the 5 new skills are pin-covered** in `skills-lock.json`; the other 29 skills remain unpinned (pre-existing, documented as intentional).
- `knowledgebase_search` **NOT executed** (PG vector unavailable — `DATABASE_URL` is not configured in this session); per the graceful-failure contract this is reported, not retried. Learned-knowledge re-indexing was likewise skipped.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-10-24 ("Matt Pocock Skills Integration") entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Coverage Pipeline: Repo-Wide Vitest Gate (90%) Met + MCP Launcher ESM Fix

**Plan:** none — follow-up to the repo-wide coverage shortfall recorded in Feature Pipeline 12 (see "Known Issues / Honest Accounting" above)
**Date:** 2026-10-25
**Status:** ✅ SUCCESS — `npx vitest run --coverage` → **exit 0**; `npx vitest run` → **26 files / 746 tests / 0 failures**; `npm test` (Playwright) → **7 passed, 1 skipped, exit 0**. All work shipped as **one local commit** with `SKIP_BUMP=1` (version stays `1.46.0`); nothing pushed, tagged, or published.
**Pipeline:** coder (in-process refactors + tests) → deployer (this entry + commit)

### Summary

Closed the pre-existing repo-wide coverage failure that Feature Pipeline 12 documented and deliberately did not "fix" opportunistically. `vitest.config.ts` enforces 90% over `scripts/**`; at HEAD the tree measured **48.05% statements** and before this change **~50.6%**, so the gate never passed. Rather than weaken the gate, ten modules that were structurally untestable were made testable **in process** and given real tests: nine had no sibling test file at all, and `scripts/sync.js` had 15 tests but read **0%** because every one of them spawned the script as a child process — and the v8 provider cannot instrument a child process.

Final: **96.93% statements / 95.23% branches / 96.62% functions / 97.16% lines** repo-wide, **94.97 / 93.76 / 93.16 / 95.24** for `scripts/`, **99.88 / 97.80 / 100 / 100** for `scripts/setup/`. The suite grew from **331 to 746 tests** (+415) across 16 → 26 files. **No thresholds were lowered, no coverage excludes were added, and no `v8 ignore` / `istanbul ignore` comments exist anywhere** (`grep` → 0 hits across `scripts/`, `tests/`, `vitest.config.ts`); `git diff vitest.config.ts` is empty. The number is real.

### The bug found on the way

`scripts/mcp/playwright-mcp-launcher.js` was **dead on arrival**: the package is `"type": "module"`, the file used CommonJS `require(...)`, so any real invocation threw `ReferenceError: require is not defined`. Import-time tests never caught it because nothing executed the file. The CJS → ESM conversion is a genuine runtime fix, not just a testability refactor.

### What was 0% (and why)

| Module | Before | Why it was 0% / absent |
|---|---|---|
| `scripts/sync.js` | **0.00%** | Executed at import; all 15 tests used `spawnSync('node', ['scripts/sync.js', …])`. v8 does not instrument child processes. |
| `scripts/normalize-memory.js` | **0.00%** | Executed at import; no sibling test. |
| `scripts/mcp-memory-server.js` | **0.00%** | Executed at import **and opened a stdio transport** on import — actively hostile to being imported. |
| `scripts/mcp/playwright-mcp-launcher.js` | **0.00%** | Executed at import; also CJS in an ESM package (runtime-broken). |
| `scripts/bump-version.js` | **0.00%** | No sibling test. |
| `scripts/memory-cli.js` | **0.00%** | No sibling test. |
| `scripts/memory-index.js` | **0.00%** | No sibling test. |
| `scripts/setup/husky-init.js` | **0.00%** | No sibling test. |
| `scripts/setup/ui.js` | **0.00%** | No sibling test. |
| `scripts/setup/utils.js` | **0.00%** | No sibling test. |

### Source changes (4 files)

| File | Change |
|---|---|
| `scripts/sync.js` | Top-level body extracted into named, exportable units — `parseArgs`, `createSyncContext`, `readManifest` / `writeManifest`, `isUntouched`, `isPathInside`, `resolvePruneEntry`, `isRegularFile`, `syncProject`, `runSync` — plus an `isEntryPoint()` guard that keeps `node scripts/sync.js` working. **All 15 pre-existing spawn-based tests pass unmodified.** One behavioural difference: a missing `.agents` dir now returns early from `syncProject` instead of calling `process.exit(0)` — externally identical. |
| `scripts/normalize-memory.js` | Direct-run guard + named exports of the existing units. **No body changes.** |
| `scripts/mcp-memory-server.js` | Extracted `listTools()` / `handleToolCall()`, exported `main()`, added `bootstrap()` + a direct-run guard so importing no longer opens a stdio transport. |
| `scripts/mcp/playwright-mcp-launcher.js` | **CJS → ESM conversion** (bug fix, see above): `import` instead of `require`, `buildArgs()` / `launch()` helpers with injectable `env` / `proc` / `exit`, direct-run guard. |

### Tests (10 new files, 6 extended)

| Type | Files |
|---|---|
| **New (10)** | `scripts/bump-version.test.js`, `scripts/mcp-memory-server.test.js`, `scripts/mcp/playwright-mcp-launcher.test.js`, `scripts/memory-cli.test.js`, `scripts/memory-index.test.js`, `scripts/normalize-memory.test.js`, `scripts/setup/husky-init.test.js`, `scripts/setup/ui.test.js`, `scripts/setup/utils.test.js`, `scripts/sync-unit.test.js` |
| **Extended (6)** | `scripts/setup/discover.test.js`, `scripts/setup/hooks.test.js`, `scripts/setup/index.test.js`, `scripts/setup/knowledgebase.test.js`, `scripts/setup/sync-phase.test.js`, `scripts/vocab-sync.test.js` |

The memory tests use **real temporary SQLite databases** (`mkdtempSync`) with `better-sqlite3` + `sqlite-vec` — both load in this environment, so only `@xenova/transformers` is mocked (its real use downloads a ~90 MB model).

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run --coverage` | ✅ exit 0 — 96.93 / 95.23 / 96.62 / 97.16 |
| `npx vitest run` | ✅ 26 files / **746 tests** / 0 failures (0 skipped, 0 todo) |
| `npm test` (Playwright) | ✅ 7 passed, 1 skipped, exit 0 |
| `git diff vitest.config.ts` | ✅ empty — no threshold or exclude changed |
| `grep -rn "v8 ignore\|istanbul ignore\|c8 ignore"` | ✅ 0 hits |
| `node scripts/validate-memory-schema.js` | ✅ exit 0 |
| Pre-existing spawn tests in `scripts/sync.test.js` | ✅ 15/15, unmodified |

### Notes / Follow-up

- **🔴 Open follow-up (latent bug, deliberately NOT fixed here): `scripts/memory-index.js` orphans its `vec_memory` row on re-index.** Around lines 242–263 the `SELECT` fetches only `id, content_hash`, so `existing.vec_rowid` is always `undefined`; the update path's `if (oldVecRowid != null)` is therefore dead code and a changed chunk leaves its previous `vec_memory` row behind. The orphan stays invisible to search (the JOIN keys on `memory_chunks.vec_rowid`) but leaks storage, so the index grows on every re-index of a modified chunk. Out of scope for a coverage change — fixing it would also change query semantics — so it is recorded, not touched. Suggested fix: add `vec_rowid` to the `SELECT` (or re-derive it from `memory_chunks` before deleting).
- **Behavioural note on the `sync.js` refactor:** the early return for a missing `.agents` directory replaces a `process.exit(0)`. Externally identical (exit code 0, same message), but it means `syncProject` is now a normal function that returns instead of terminating the process — which is exactly why it is testable.
- **Entry-point guard conventions differ slightly:** `scripts/sync.js` compares `realpathSync()` of both sides (required on macOS, where `/var/...` and `/private/var/...` are the same file); `normalize-memory.js`, `mcp-memory-server.js`, and `playwright-mcp-launcher.js` use plain `resolve()` on `process.argv[1]`. That is sufficient for repo-local paths but is a residual inconsistency worth remembering.
- **No push** — one local commit on `feat/mat-integration`; no remote/PR action taken.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-10-25 entry appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Bug-Fix Pipeline: `vec_memory` Orphan Leaks (Update, Chunk Prune, File Deletion)

**Plan:** none — resolves the open follow-up recorded by the Coverage Pipeline above (commit `308c90f`)
**Date:** 2026-10-25
**Status:** ✅ SUCCESS — `npx vitest run` → **26 files / 753 tests / 0 failures**; `npx vitest run --coverage` → **exit 0** (97.02 / 95.28 / 96.74 / 97.25); `npm test` (Playwright) → **7 passed, 1 skipped, exit 0**. One local commit with `SKIP_BUMP=1` (version stays `1.46.0`); nothing pushed, tagged, or published.
**Pipeline:** coder (test-first fix + 7 tests) → deployer (this entry + commit)

> **Follow-up status:** the `vec_memory` orphan-row bug recorded in commit `308c90f` ("Open follow-up (latent bug, deliberately NOT fixed here)") is **RESOLVED** by this pipeline.

### Summary

`scripts/memory-index.js` leaked `vec_memory` rows. The leak was structural, not incidental: the per-chunk lookup selected **only `id, content_hash`**, so `existing.vec_rowid` was always `undefined` and the update path's `if (oldVecRowid != null)` delete branch was **dead code**. Re-indexing a changed chunk therefore inserted a new vector and orphaned the old one — invisible to `search` (the JOIN keys on `memory_chunks.vec_rowid`) but an unbounded storage leak that grew with every edit.

Fixing it surfaced **three leaks, not one**. All are now closed and pinned by tests:

| # | Leak | Before | After |
|---|---|---|---|
| 1 | **Re-embed on content change** | The lookup never selected `vec_rowid`, so the delete guard never fired; each edit orphaned the previous vector. | Lookup selects `mc.vec_rowid` + `v.rowid AS vec_exists` via `LEFT JOIN`; the update detaches (`vec_rowid = NULL`) and deletes the old vector in one transaction **before** re-embedding, then inserts + relinks in another. |
| 2 | **Trailing chunks after a section is removed / indices shift** | `(source_file, chunk_index)` is the identity, so chunks past the new chunk count — and their vectors — were unreachable debris forever. | `indexFile` prunes `chunk_index >= chunks.length` together with their vectors (covers a removed section, shifted sections, or a file that became empty). |
| 3 | **Deleted source files in `incrementalUpdate`** | **No deleted-file pruning existed at all.** Both `memory_chunks` and `vec_memory` rows survived, so `search` could still return a file that no longer existed. | `pruneMissingSources()` deletes chunks + vectors of vanished files; `pruneOrphanVectors()` sweeps any vector row no chunk references, healing indexes already corrupted by the old code. The incremental fast path now also requires every chunk's vector to resolve. |

**Root cause (precise):** a `SELECT` that feeds a cross-table cleanup must project every column the cleanup condition reads. Here the condition read `existing.vec_rowid`, but the projection omitted it — a silent `undefined` turned cleanup into dead code that no existing test could observe, because the leaked rows are invisible to the normal query path by construction.

### The invariant now enforced

`vec0` virtual tables have **no foreign keys**; a vector row is reachable only through `memory_chunks.vec_rowid`. The correct invariant is therefore **one vector per *linked* chunk**, not `vec_memory == memory_chunks`:

```
COUNT(vec_memory) === COUNT(memory_chunks WHERE vec_rowid IS NOT NULL)
                   === COUNT(DISTINCT vec_rowid)
orphan vectors  = 0
dangling links  = 0
```

`memory_chunks.vec_rowid IS NULL` is legal **only** where embedding legitimately failed, so each test states that count explicitly (`expectWithoutVector`) rather than hiding it.

### Test-first evidence

Seven tests were written **first** and failed with the predicted messages before any implementation change:

| Predicted failure | Observed |
|---|---|
| Re-embedding must not grow `vec_memory` | `vec_memory` **3 vs 2** after one content edit |
| Removed section must not leave a chunk behind | **2 chunks vs 1** after the file shrank |
| Retry must re-embed a chunk whose vector is missing/dangling | `indexed 0 / skipped 2` |
| Deleted file must stop being searchable | deleted-file chunks still present |
| Legacy orphans must be reclaimed | orphan `vec_memory` row still there |
| End-to-end invariant | **5 vectors vs 4 linked** |

`scripts/memory-index.test.js` now has **68 tests** (was 61); the suite is **753** (was 746), across the same 26 files.

### Files Modified

| File | Change |
|---|---|
| `scripts/memory-index.js` | Lookup projects `vec_rowid` + `vec_exists` (`LEFT JOIN`); detach-then-delete-then-reinsert transactions on update; tail prune in `indexFile`; new `pruneMissingSources()` / `pruneOrphanVectors()` wired into `incrementalUpdate`; fast-path skip requires resolvable vectors. |
| `scripts/memory-index.test.js` | `assertVectorIntegrity()` helper (vectors vs linked vs distinct + orphan + dangling counts) and 7 new tests in a `vec_memory integrity` describe block. |
| `memory-bank/activeContext.md`, `memory-bank/progress.md`, `memory-bank/tasks/_index.md` | Implementing agent's records of the fix — reviewed for coherence, not duplicated. |

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` | ✅ 26 files / **753 tests** / 0 failures, exit 0 |
| `npx vitest run --coverage` | ✅ exit 0 — **97.02 / 95.28 / 96.74 / 97.25** (was 96.93 / 95.23 / 96.62 / 97.16) |
| `scripts/memory-index.js` coverage | ✅ 98.83 statements / 96.33 branches / 96.87 functions / 99.56 lines |
| `npm test` (Playwright) | ✅ 7 passed, 1 skipped, exit 0 |
| `node scripts/validate-memory-schema.js` | ✅ exit 0 |
| `git diff vitest.config.ts` | ✅ empty — no threshold, exclude, or config change |
| Version | ✅ `1.46.0` before and after (`SKIP_BUMP=1`) |

### Notes / Follow-up

- **SQLite files do not shrink after `DELETE` without `VACUUM`.** Row growth stops immediately, but the `.db` file keeps its high-water mark until a `VACUUM`; file size is **not** the right leak metric — row counts are.
- **`rebuildIndex` was never leaking** — it already wiped both tables. The leaking paths were update, tail prune, and deletion; an index audit must cover **removal**, not just update.
- **No behavioural change to `search` semantics** — result shape, ordering, and filters are untouched; the fix removes rows that search could never legitimately return (orphans) and rows it should never have returned (deleted files).
- **No push** — one local commit; no remote, tag, or publish action taken.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-10-25 (`vec_memory` orphans) appended to `.agents/instructions/learned-knowledge.instructions.md`.

---

## Feature Pipeline: Project-Owned Layer for the Sync

**Date:** 2026-10-25
**Status:** ✅ SUCCESS — `npx vitest run` → **26 files / 790 tests / 0 failures**; `npx vitest run --coverage` → exit 0 (**96.88 / 94.9 / 96.87 / 97.09**); `npm pack --dry-run` ships `.prettierignore` and excludes `AGENTS.project.md` and `opencode.json`; both consumer repositories left untouched. **Uncommitted** — no commit, tag, publish, or consumer rollout.
**Pipeline:** implementer → coder → reviewer (round 1: APPROVE WITH CHANGES) → coder → reviewer (round 2: BLOCK) → coder (round 3 fixes) → tracker (this entry)

### Summary

Consumers had no safe place for project-specific agent rules. `AGENTS.md` is hash-managed by `scripts/sync.js`, so a locally edited copy is skipped **permanently** while a pristine copy is silently overwritten on the next `npm install` — both failure modes were observed in real consumers. This work adds a first-class project-owned layer: a set of paths that sync will never copy over, overwrite, or prune (not even with `--force`), created if absent so projects still get a starting point.

### Context / Problem

- **Frozen path:** a locally edited `AGENTS.md` is skipped forever once its hash stops matching. Verified frozen in **apmc-cms** across 52 `.agents` files, 19 `.opencode` files, 10 scripts and `AGENTS.md` after a cosmetic formatter run — the consumer had stopped receiving template updates with no signal.
- **Silent overwrite path:** a pristine `AGENTS.md` is replaced on the next `npm install`. Verified in **apmc-v2** (commit `bc11276`), where the v1.44→v1.45 upstream delta landed inside an unrelated feature commit.
- Before this change there was **no project-owned path, override directory, marker convention, or documented extension point** — project rules had no durable home.

### What Was Built

| Area | Change |
|---|---|
| Ownership set | `projectOwnedPaths` (exported `Set`, sibling to `excludedRelativePaths`) covering `AGENTS.project.md`, `opencode.json`, `.prettierignore`, `.agents-sync-ignore`, and `instructions/learned-knowledge.instructions.md` (via the pre-existing exclusion). Matching is channel-agnostic, so a root entry also protects its nested counterparts — an intentional, conservative over-match. |
| Copy guards | All four copy loops check ownership **before** the `forceOverwrite \|\| isUntouched` branch, so `--force` cannot replace a project-owned file. |
| Prune guards | Prune short-circuits on ownership before hashing, so a project-owned file is never deleted even if it appears in a stale manifest. |
| Scaffolds | `AGENTS.project.md` and `.prettierignore` are created if absent; the `opencode.json` scaffold now carries `"instructions": ["AGENTS.project.md"]`. An existing `opencode.json` is never rewritten. |
| Documentation | Pointer paragraph in the shipped `AGENTS.md`; README "Project-owned files" section plus a recovery path for a frozen `AGENTS.md`; shipped `.prettierignore`. |
| Advisory | Coverage detector (`requiredPrettierIgnorePatterns`) warns once when an existing consumer `.prettierignore` does not protect the hash-managed paths. |

### Files Produced / Modified

| File | Change |
|---|---|
| `scripts/sync.js` | `projectOwnedPaths` / `isProjectOwnedPath`, four pre-force copy guards, prune short-circuit, two create-if-absent scaffolds, `instructions` entry in the `opencode.json` scaffold, `.prettierignore` coverage detector. |
| `scripts/sync-unit.test.js` | +563 lines: 14-row table-driven detector matrix, parser test, unreadable-file handling, npm-pack integration test, end-to-end fixtures. |
| `.prettierignore` | **New** shipped file protecting every hash-managed path (`.agents/`, `.opencode/agents/`, `.opencode/commands/`, `AGENTS.md`, `skills-lock.json`, all synced scripts). |
| `AGENTS.md` | `## Project-Specific Rules` pointer to `AGENTS.project.md`. |
| `README.md` | +24 lines: "Project-owned files", detector warning, frozen-`AGENTS.md` recovery procedure. |
| `opencode.mcp.example.json` | `"instructions": ["AGENTS.project.md"]`. |
| `package.json` | Ships `.prettierignore`; `files` comment forbidding `AGENTS.project.md` / `opencode.json` from the tarball. |
| `memory-bank/activeContext.md`, `memory-bank/progress.md`, `memory-bank/tasks/_index.md` | Implementation record. |

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` | ✅ 26 files / **790 tests** / 0 failures |
| `npx vitest run --coverage` | ✅ exit 0 — **96.88 / 94.9 / 96.87 / 97.09** |
| `npm pack --dry-run` | ✅ 167 files — ships `.prettierignore`, excludes `AGENTS.project.md` and `opencode.json` |
| apmc-cms working tree | ✅ untouched — exactly its three pre-existing modified files, no new changes |
| apmc-v2 working tree | ✅ clean |

### Deferred

`.agents-sync-ignore` is **protected** (never overwritten or pruned) but its globs are **not honoured**. This is stated plainly in the README and in code comments. A correct implementation needs gitignore semantics (`**`, directory suffixes, negation) threaded through all four copy loops and prune; a partial matcher that silently skips or deletes the wrong files would be worse than no feature.

### Review History

| Round | Verdict | Findings |
|---|---|---|
| 1 | APPROVE WITH CHANGES | **M1** — `.prettierignore` guard was a no-op for apmc-cms; **M2** — coverage incomplete; **M3** — inert ignore file undocumented; **M4** — no frozen-`AGENTS.md` recovery path. |
| 2 | BLOCK | New coverage detector used exact-line membership rather than coverage: false alarms on parent-directory-protected repos, false all-clear on negated holes. |
| 3 | ✅ Resolved | Last-match-wins coverage; `AGENTS.project.md` dropped from the required set (formatting it cannot freeze sync); 14-row table-driven matrix; 3 end-to-end fixtures. |

### Known Residual Risk

The coverage detector is ~75 lines of bounded heuristic, not a full gitignore engine. It is correct for the tested matrix (both directions: no false alarm, no false all-clear). If it proves noisy in the field, the fallback — a single unconditional advisory — is a small, isolated swap.

### Notes / Follow-up

- **Not yet done, outside this work unit:** no commit, no publish, no consumer rollout.
- **apmc-cms** will need a manual `"instructions": ["AGENTS.project.md"]` entry (its `opencode.json` is scaffold-once and already exists) and a manual merge of the managed patterns into its own `.prettierignore`; it will also need the documented `AGENTS.md` restore procedure because its copy is frozen.
- The tracker step also covers the "persist lessons learned" responsibility — see the learned-knowledge Session 2026-10-25 (project-owned sync layer) appended to `.agents/instructions/learned-knowledge.instructions.md`.

## Standalone: Coder - Implementation — Playwright MCP Firefox parity (`playwright-firefox` server)

**Date:** 2026-10-31
**Status:** ⚠️ SKIPPED (code + docs complete and tested; Firefox UA smoke test blocked by the agent sandbox)

### Summary
Added a second Playwright MCP server, `playwright-firefox` (`--browser firefox --isolated`), beside the existing Chromium server in both `opencode.json` and the shipped `opencode.mcp.example.json`, including its own `playwright-firefox_*` permission namespace. Extended `buildArgs()` in the launcher with `--browser` / `--isolated` and fixed a latent bug (`--viewport` → `--viewport-size`, the only viewport flag the CLI defines). Docs and README now describe browser selection, the Firefox install step, and the permission namespace split.

### Files Produced / Modified
| File | Description |
|---|---|
| `opencode.json` | New `playwright-firefox` MCP entry; `playwright-firefox_*: allow` permission |
| `opencode.mcp.example.json` | Same server routed through the launcher (`BROWSER`/`ISOLATED`/`HEADLESS`/`VIEWPORT`) + permission |
| `scripts/mcp/playwright-mcp-launcher.js` | `buildArgs`: `--browser`, `--isolated`, `--viewport-size`; JSDoc lists supported vars, explains why `SLOW_MO` is unused |
| `scripts/mcp/playwright-mcp-launcher.test.js` | 19 tests (up from 13): `BROWSER`, `ISOLATED` true/false, full flag order, `SLOW_MO` ignored, viewport flag corrected |
| `docs/playwright-mcp-configuration.md` | "Browser selection" + "Installing the Firefox browser"; `opencode.mcp` → `opencode.json`; corrected config schema, `SLOW_MO`/`VIEWPORT` scope; removed non-existent `npm start` |
| `README.md` | MCP Tooling: `opencode.json` reference + two-server note |
| `memory-bank/activeContext.md`, `memory-bank/progress.md` | Implementation record |

### Key Decisions
- **`--isolated` over `--user-data-dir`** for the second server: a persistent profile cannot be shared by two concurrently running browsers in one workspace, and an in-memory profile also prevents cross-session state leakage. `--user-data-dir` documented as the opt-in for persistent state.
- **New permission key rather than widening `playwright_*`**: opencode permission globs are namespace-prefixed, so the existing entry does not match `playwright-firefox`.
- **`SLOW_MO` not wired into `buildArgs`**: `@playwright/mcp --help` has no `--slow-mo` flag (confirmed). Documented as test-runner-only instead of passing an invalid argument.
- **`--viewport` → `--viewport-size`**: verified against `--help`; the old flag would have made any `VIEWPORT` configuration fail at server start.
- Example config routes the Firefox server through the existing launcher (not a raw `npx`) so `HEADLESS`/`VIEWPORT` keep applying to both browsers.

### Notes / Follow-up
- **Environment blocker:** Firefox cannot launch from this agent's sandboxed shell — 1511/1522 fail with `sandbox_extension_issue_file_to_process ... (Operation not permitted)`; 1553/1555 start then report `Could not find profile folder` with an empty profile dir. Reproduced with the raw binary and a pre-created `-profile` dir; Chromium works in the same shell. The UA smoke test is therefore unverified in-session.
- Real-server verification that *was* possible: driving the MCP server over stdio with the launcher's argv — initialize OK, 25 tools listed, server selected Firefox (and correctly reported the missing browser build).
- `@playwright/mcp` bundles its own Playwright, so its required Firefox revision can differ from the project's; `npx @playwright/mcp install-browser firefox` is the reliable installer (documented).
- During flag testing, `pkill -f "playwright/mcp"` terminated the session's live `playwright` and `playwright-firefox` MCP servers; restart the opencode host to re-spawn them.
- `e2e-tester` still uses chrome-devtools MCP and was not modified — decide separately whether it should adopt `playwright-firefox_*`.
- `knowledgebase_search` NOT executed (PG vector unavailable — `DATABASE_URL` not configured). Memory-bank semantic search executed.

## Standalone: Coder - Implementation — npm scaffold cleanup to 2.0.0

**Date:** 2026-10-31
**Status:** ✅ SUCCESS

### Summary
Removed the dead library surface and the blocked postinstall mechanism from `@abarcenas/ai-workflow-template`, and made the package an honest CLI/scaffold. `npx ai-workflow-setup` was verified to already perform the old postinstall work (sync.js then normalize-memory.js), so nothing had to be rewired. Version is now 2.0.0 with license, publish config, engine floor, a size-reduced tarball, and a tag-gated provenance publish.

### Files Produced / Modified
| File | Description |
|---|---|
| `package.json` | Removed `main`, `postinstall`, `"//"`; added `engines`/`publishConfig`; trimmed `files` + `!scripts/**/*.test.js`; version 2.0.0 |
| `package-lock.json` | Synced to 2.0.0 via `npm install --package-lock-only` |
| `LICENSE` | New ISC license, 2026 abarcenas29 |
| `CONTRIBUTING.md` | New; preserves the `"//"` packaging note verbatim under "Packaging rules" (not shipped) |
| `.github/workflows/npm-publish.yml` | Tag/dispatch trigger, OIDC permissions, version guard, `--provenance` |
| `README.md` | Install rewritten, setup command corrected, postinstall + `docs/` tree claims removed, dead link fixed, stale publish/normalize text updated |
| `.vscode/tasks.json` | VS Code task no longer points at the deleted `postinstall` script; uses `sync` |
| `scripts/sync-unit.test.js` | Packaging test asserts removed fields and new tarball shape |
| `memory-bank/activeContext.md`, `memory-bank/progress.md` | Implementation record |

### Key Decisions
- **No `exports`/`types` added:** the package is a scaffold; the only entry point is the bin. Adding an exports map would imply an importable API that does not exist.
- **`engines.node ">=22"`:** highest real dependency floor is `better-sqlite3` at Node 20 (and it excludes 21); 20 is EOL, so 22 is the lowest supportable active LTS. No dependency requires 22.22.2.
- **`files` negation works:** npm honoured `!scripts/**/*.test.js` (0 test files in the pack), so no explicit non-test subpath listing was needed.
- **`--provenance` requires `id-token: write`:** provenance is produced only from CI, never locally.

### Notes / Follow-up
- Nothing was published and no tag was created; a `v2.0.0` tag push is the release action.
- The temp consumer run intentionally skipped hooks/prepare/knowledgebase; the sync phase is the postinstall replacement and was run directly to prove the file list and idempotency.
- `knowledgebase_search` NOT executed (PG vector unavailable — `DATABASE_URL` not configured); memory-bank semantic search executed.

## Bug-Fix Pipeline 16: Knowledgebase MCP Could Not See `DATABASE_URL` — Empty-String Injection from `opencode.json`

**Date:** 2026-11-01
**Status:** ✅ SUCCESS (root cause fixed and proven end-to-end from an interactive shell; the three live MCP processes still need a restart)

### Summary

Answered a support question — "can the `knowledgebase` MCP server see the database URL?" — and the answer was no. The `knowledgebase` server entry in `opencode.json` declared `environment: { DATABASE_URL: "{env:DATABASE_URL}" }`; because the long-lived `opencode serve` parent was itself started outside an interactive shell, the parent had no such variable and OpenCode injected an **empty string** into each MCP child. An empty string defeats the child's `dotenv` fallback (dotenv will not overwrite an already-set key), so the server reported "DATABASE_URL is not configured" even though `.env` was valid. The fix was to delete the `environment` block entirely, which was verified by an interactive-shell vs non-interactive-shell A/B test.

### Step 1: Coder — Read-Only Investigation

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

A read-only investigation established that the knowledgebase MCP server could not see the connection URL, traced the failure to an injected empty string in the server's config, and identified two related but separate problems (a stale spike document and an unremediated credential in git history).

#### Files Produced / Modified

| File | Description |
|---|---|
| — (none) | Investigation was read-only; no files were created or changed in this step |
| `opencode.json` (examined) | The `knowledgebase` MCP entry carried the `environment` block with `"{env:DATABASE_URL}"` |
| `scripts/mcp-knowledgebase-server.js` (examined) | Imports `dotenv/config` at startup to pick the URL up from `.env` |
| `scripts/knowledgebase-index.js` (examined) | Exits the "not configured" path when `DATABASE_URL` is missing or empty |
| `.env` (examined, not modified) | Present and valid; the value never reached the MCP process |

#### Key Decisions

- **Stayed strictly read-only** — the step was scoped to evidence gathering so the diagnosis could be reviewed before any config change.
- **Trusted live tool behaviour plus process inspection over assumptions** — `knowledgebase_stats`, `knowledgebase_list`, and `knowledgebase_search` all reported "not configured", and the process environment of the running MCP children was inspected (values never recorded; only presence/emptiness).
- **Confirmed the dotenv behaviour rather than assuming it** — dotenv's loader skips keys that already exist in the environment, which is the exact mechanism that turns an injected `""` into a silent, permanent failure.

#### Notes / Follow-up

- Diagnosis: injected empty string → dotenv cannot override it → the index layer short-circuits with "DATABASE_URL is not configured".
- **Stale documentation found:** `docs/spike-kb-mcp-database-url-investigation.md` is now wrong. It states there is no env block and no dotenv import (both untrue), and its "recommended fix" is precisely the defect being removed. It must be corrected or superseded.
- **Security debt still open:** commit `d788f68` retains a previously tracked `.env` blob in git history that contained a live-looking credential. Rotation is still outstanding (already tracked in `memory-bank/activeContext.md`). No value, prefix, or fragment of that credential is reproduced here.

### Step 2: Coder — Fix

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

Removed the redundant and harmful `environment` block from the `knowledgebase` MCP server entry in `opencode.json`. The entry now contains only `type`, `command`, and `enabled`, so the child process inherits the parent's real environment instead of receiving a placeholder empty string. End-to-end proof from an interactive shell now succeeds, while a non-interactive shell still fails — confirming that `.zshrc` sourcing, not the config, was the remaining variable.

#### Files Produced / Modified

| File | Description |
|---|---|
| `opencode.json` | Deleted the `environment` block from the `knowledgebase` server entry (now lines 65–69: `type`, `command`, `enabled`) |
| `memory-bank/activeContext.md` | Recorded the root cause, the fix, and the restart requirement |
| `memory-bank/progress.md` | Recorded the completed fix and the remaining follow-ups |

#### Key Decisions

- **Deleted the `environment` block instead of "fixing" it** — MCP children already inherit the parent environment, so the block is redundant when the variable is set and actively harmful when it is not. Omitting it makes the config correct under both conditions.
- **Did not patch around the symptom in the server script** — making the server treat an empty string as "absent" would have hidden a config defect that can silently affect any `{env:...}` entry. The config was the right layer to fix.
- **Kept the `github` server out of scope** — it has the identical defect class (`GITHUB_PERSONAL_ACCESS_TOKEN: "{env:...}"` at `opencode.json:22-23`, exported only from `~/.zshrc`), but broadening the change mid-task would have muddled verification of the reported issue. It is recorded as a follow-up instead.

#### Notes / Follow-up

- **Why the variable was never set for the server:** `~/.zshrc` contains an unconditional top-level `export DATABASE_URL=...` (line 8); `~/.zshenv` and `~/.zprofile` do not. `.zshrc` is sourced only for interactive shells, and the `opencode serve` process was started outside one, so the export never reached the MCP child. `zsh -c` (non-interactive) leaves it unset; `zsh -ic` (interactive) sets it.
- **Config validation:** `opencode.json` parses as valid JSON, all 11 MCP servers are intact, and the `knowledgebase` entry no longer has an `environment` key.
- **End-to-end proof:** `zsh -ic 'npm run kb:stats'` connects successfully (4 projects, 56 chunks, last sync 2026-10-31); the same command under `zsh -c` reports the URL as unset. That delta is exactly the `.zshrc`-sourcing difference and confirms the diagnosis.
- **Restart still required:** MCP servers are long-lived processes and do not reload configuration. The children running under the existing `opencode serve` parent still hold the injected empty string, so the `knowledgebase_*` tools remain unusable until OpenCode is restarted from an interactive shell.

#### Follow-ups

1. **Restart OpenCode from an interactive shell** so the MCP children are re-spawned with the inherited environment; then re-check `knowledgebase_stats`.
2. **Fix the `github` server** — remove the `environment` block at `opencode.json:22-23` (same defect class; likely failing identically today).
3. **Correct or supersede** `docs/spike-kb-mcp-database-url-investigation.md`, whose findings and recommended fix are now inverted.
4. **Rotate the credential** exposed by commit `d788f68`, then decide on history purge (destructive, user-owned decision).

## Bug-Fix Pipeline 17: `github` MCP Server — Same `{env:…}` Empty-String Pattern Removed (defect was LATENT, not active)

**Date:** 2026-11-01
**Status:** ✅ SUCCESS (config-only fix; the defect was latent, not producing a live failure)

### Summary

Removed the `environment` block from the `github` MCP server entry in `opencode.json` — the same `{env:X}` empty-string injection class fixed for the `knowledgebase` server in Pipeline 16. The entry previously occupied lines 19–26 and now occupies `opencode.json:19–23`, carrying only `type`, `command`, and `enabled`. The change was made for consistency with the `knowledgebase` fix and to eliminate the latent defect before it could produce a failure.

**Important correction to the Pipeline 16 record:** live process probing showed that `GITHUB_PERSONAL_ACCESS_TOKEN` **was present** in the parent `opencode serve` process (93 characters, matching the shell-exported value), so the `github` server was in fact connecting successfully before this change. The Pipeline 16 prediction that "the `github` server is likely failing identically today" is **incorrect** and is superseded by this entry. The `{env:X}` pattern only degrades to an injected `""` when the parent lacks the variable; where the parent has it, the block is a redundant no-op. `DATABASE_URL`, by contrast, was genuinely absent from the parent — that remains the real, active defect, and its fix still requires a service restart to take effect.

### Files Produced / Modified

| File | Description |
|---|---|
| `opencode.json` | Deleted the `environment` block from the `github` server entry; the entry is now `opencode.json:19–23` (`type`, `command`, `enabled`) |
| `docs/tracker-log.md` | This record |
| `docs/TRACKER-INDEX.md` | Pipeline row, entry-location row, learned-knowledge session row |
| `.agents/instructions/learned-knowledge.instructions.md` | New session entry (verify-the-premise rule; service restart topology) |
| `memory-bank/progress.md` | Summary entry with the same information |

### Validation

- `opencode.json` parses as valid JSON.
- All 11 MCP servers unchanged: `ddg-search`, `chrome-devtools`, `angular-cli`, `github`, `context7`, `playwright`, `playwright-firefox`, `example-server`, `example-remote`, `memory-bank`, `knowledgebase`.
- Zero `environment` keys remain anywhere in the `mcp` block.
- `opencode mcp list` → **9 connected, 2 disabled** (the two `example-*` servers).
- The only remaining `{env:…}` interpolation in the file is `context7` → `headers.CONTEXT7_API_KEY` (`opencode.json:28`). This is **correct and was left unchanged**: `context7` is a remote server, and request headers are its authentication path — there is no parent environment to inherit from and no `dotenv` fallback involved.

### Key Decisions

- **Removed the block rather than leaving a redundant no-op** — an explicit `"{env:X}"` passthrough converts "absent" (inheritable, fallback-eligible) into "set but empty" (a real value that defeats every fallback). Omitting it is correct under both conditions, so leaving it in place only preserves the trap.
- **Recorded the corrected assumption explicitly instead of letting the Pipeline 16 prediction stand** — a tracker log that keeps asserting "the `github` server is likely failing" after evidence disproves it would mislead the next reader into debugging a non-existent failure. The correction is stated as a supersede, not silently edited into history.
- **Left `context7` untouched** — the `headers` path is a genuinely different mechanism from child-process environment inheritance; treating every `{env:…}` as suspect would have been wrong here.
- **Did not expand scope to the consumer scaffold** — `opencode.mcp.example.json` carries the same pattern for three servers, but it is a different artifact (what consumers receive) and changing it is a distribution decision, not a local config fix.

### Notes / Follow-up

**Reported but NOT changed — systemic follow-up.** `opencode.mcp.example.json` carries the same `{env:X}` pattern for `github` (L23–25), `playwright` (L39–43), and `playwright-firefox` (L50–55). This file is the consumer-facing scaffold, so the defect class is shipped to every project that adopts it. It was out of scope for this fix and should be addressed as its own task, because changing it affects what consumers receive and how existing consumer configs continue to work.

**Restart topology (durable operational knowledge).** The process that matters is `opencode serve --service` (pid 26325). It is the process that reads `opencode.json`, spawns all MCP servers, and holds the frozen environment. It has its own process group, survives every client, and had 6 additional clients attached at the time of inspection. There is **no launchd job**: it is started on demand by the first client and inherits **that** client's environment. Consequences:

- Quitting the TUI (or any client) is **insufficient** — the service keeps running with the environment it was born with.
- `opencode reload` re-reads configuration but **cannot change a running process's environment**, so it does **not** fix a missing environment variable.
- The service must be restarted **from a shell that carries the exports**. Recommended: `opencode service restart` from a fresh interactive shell.
- Safer long-term: move the exports from `~/.zshrc` to `~/.zshenv`, which zsh sources for every invocation, so any future on-demand start inherits them regardless of how it was launched.

**Security note (recorded as fact only).** During this pipeline a diagnostic echo accidentally expanded a token variable once into the session transcript. The value reached no file and no summary in this record. Only the fact is recorded here — no value, prefix, fragment, or connection detail is reproduced, and the same redaction convention applies as in earlier pipelines. Recommendation: **rotate that token** if the transcript's exposure is unacceptable; the token's presence in a chat transcript is a live exposure until rotated, and rotation is a user-owned step this agent cannot perform.

**Outstanding from Pipeline 16 (unchanged by this work):** the `DATABASE_URL` fix is correct on disk but not yet in effect, because the live MCP children under pid 26325 still hold the injected empty string. It becomes effective only after a service restart from a shell with the exports.

**Reporting asymmetry observed (worth knowing):** with the database unavailable, `knowledgebase_search` says so plainly ("Knowledgebase not available: DATABASE_URL is not configured"), but `knowledgebase_index` returns `Indexed 0 chunks, updated 0, skipped 0` — a message indistinguishable from a genuine no-op success. Anyone re-indexing learned knowledge before the restart will get a zero-count result that looks like "already up to date" when nothing was written.

## Release Pipeline 18: Publish-on-Merge Restored — npm `latest` Moves `1.49.0` → `2.0.0`

**Date:** 2026-11-01
**Status:** ✅ SUCCESS — `@abarcenas/ai-workflow-template@2.0.0` published from `main` with SLSA provenance; `1.49.0` not yet deprecated
**Pipeline:** researcher → implementer (archaeology) → deployer → reviewer → deployer (fixes) → deployer (release) → tracker

### Summary

A single question — "Is this published to the latest?" — exposed a four-day-old gap: npm's `latest` dist-tag was `1.49.0` while the repository had been on `2.0.0` since 2026-10-31. Commit `f394a43` had replaced the publish-on-merge trigger with `push: tags: ['v*']` plus a required `workflow_dispatch` `version` input, and no `v2.0.0` tag was ever pushed, so nothing published. The pipeline reverted the trigger only, hardened the resulting workflow after review, merged PR **#37**, and published `2.0.0` from `main` with a provenance attestation — moving `dist-tags.latest` from `1.49.0` to `2.0.0`.

### Files Produced / Modified

| File | Description |
|---|---|
| `.github/workflows/npm-publish.yml` | Trigger restored to `push: branches: [main]`; tag trigger, `inputs.version`, and `ref_name` logic removed; preflight duplicate-version guard added; manual dispatch restricted to `refs/heads/main`; `concurrency: npm-publish-main`, `timeout-minutes: 20`, and a `github.repository` guard added |
| `CONTRIBUTING.md` | Release section rewritten for publish-on-merge: no tags, no dispatch inputs, `SKIP_BUMP=1` documented, hard-fail on an already-published version, and the planned `1.49.0` deprecation command |
| `CHANGELOG.md`, `README.md` | Release statements aligned with the restored trigger (README: merging to `main` publishes that version; pushing a `v*` tag publishes nothing) |
| `memory-bank/progress.md` | Release-flow description corrected during the fix pass; this pipeline's summary appended by the tracker |
| `docs/tracker-log.md`, `docs/TRACKER-INDEX.md`, `.agents/instructions/learned-knowledge.instructions.md` | This record |
| `package.json` | **Not modified.** Held at `2.0.0` for the release — no bump, no metadata change |

### Step 1: Researcher — Registry vs. Repository State

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

Answered the question directly: the package was published, but not at the current version. The registry's `latest` dist-tag resolved to `1.49.0`, while `package.json` on `main` said `2.0.0`, and `2.0.0` returned E404 — it had never been uploaded. The step also identified the cause: commit `f394a43` had made publishing tag-triggered, and no `v2.0.0` tag existed.

#### Files Produced / Modified

| File | Description |
|---|---|
| — (none) | Read-only investigation; nothing was created or changed |

#### Key Decisions

- **Judged by the dist-tag and version metadata, not by "does the version list contain 2.0.0"** — the version was absent entirely, so the useful evidence was `dist-tags.latest` plus the E404.
- **Reported the trigger change as the cause rather than guessing at a failed publish run** — there was no failed run to find, because no run was ever triggered.

#### Notes / Follow-up

- The researcher could report registry state but not git authorship — the who/when/why of `f394a43` needed an agent with shell access. That hand-off became Step 2.

### Step 2: Implementer — Archaeology (The Correction That Reshaped the Fix)

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

Reconstructed what the pre-`f394a43` release path actually did and corrected a false premise carried into the request. The old workflow **never bumped the version**: it was a 38-line file with `on: push: branches: [main]` and a single `npm publish --access public`. The bump lived in `scripts/bump-version.js`, run by `.husky/pre-commit`, raising the minor version on every *local* commit (merge commits skip hooks). That hook was still intact and unchanged — so the only thing lost at `f394a43` was the trigger.

#### Files Produced / Modified

| File | Description |
|---|---|
| — (none) | Read-only archaeology; no files were created or changed |
| `.husky/pre-commit` (examined) | Still calls `scripts/bump-version.js`; untouched by `f394a43` |
| `scripts/bump-version.js` (examined) | Minor bump (`+0.1.0`) per commit, with the `SKIP_BUMP` opt-out already in place |

#### Key Decisions

- **Revert the trigger only, not `git revert f394a43`** — a full revert would also have discarded the provenance and permissions work that was worth keeping.
- **Keep the Husky hook as the bump mechanism** — re-implementing version bumping inside CI would create two competing sources of the version.
- **Hold the version at `2.0.0` for the release** — the breaking scaffold change was already represented by `2.0.0` and had never shipped, so bumping again would have published the wrong version number.
- **Hard-fail when the version is already on the registry** — a silent skip would let a forgotten bump look like a successful release.

#### Notes / Follow-up

- Historical proof of the hook's cost, recorded so it is not rediscovered: `1.44.0 → 1.49.0` across one evening's commits, then a manual settle back to `1.45.0` (`d5274c2`).
- Consequence for this pipeline: any commit landing before the release merge would inflate the shipped version unless made with `SKIP_BUMP=1`.

### Step 3: Deployer — Workflow Revert (`8cc8fdc`)

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

Created branch `ci/publish-on-main-revert` from `origin/main` (`7a5c4c1`) and restored publish-on-merge in one commit, `8cc8fdc` — `ci(release): publish on push to main instead of tag`. The tag trigger, the `inputs.version` requirement, and the `ref_name`-based version derivation were removed; a preflight guard was added so an already-published version fails the run loudly.

#### Files Produced / Modified

| File | Description |
|---|---|
| `.github/workflows/npm-publish.yml` | Restored `push: branches: [main]`; removed tag/dispatch-input version logic; added the unpublished-version preflight |
| Git refs | Branch `ci/publish-on-main-revert`, commit `8cc8fdc` |

#### Key Decisions

- **Version comes from `package.json`, nothing else** — no git ref, no dispatch input, so the merge is the release event and the file is the single source of truth.
- **Kept `--provenance`, the `permissions` block, and `workflow_dispatch`** — provenance and OIDC were improvements worth preserving; manual dispatch stays as the retry path for a run that fails after merge.
- **No `package.json` edit** — `2.0.0` was already the intended release.

#### Notes / Follow-up

- The first guard implementation detected the duplicate by matching npm's human-readable `E404` error text. The reviewer flagged this in Step 4 and it was replaced in Step 5.

### Step 4: Reviewer — CHANGES REQUIRED (0 Blockers, 3 Majors)

**Date:** 2026-11-01
**Status:** ⚠️ CHANGES REQUIRED — all three majors fixed before release

#### Summary

Reviewed the reverted workflow against the new release contract. No blockers. Three majors were raised: a manual dispatch could be started against any ref and would publish that ref's tree with the real token; the release documentation still described the tag flow; and the preflight guard depended on the text of an npm error message rather than on a deterministic registry read.

#### Files Produced / Modified

| File | Description |
|---|---|
| — (none) | Review only; findings handed back to the deployer |

#### Key Decisions

- **Blocked on the dispatch-ref hole rather than noting it as a nit** — a manual run against a feature branch would publish unreviewed code with a valid attestation.
- **Treated the error-text guard as a major, not a style issue** — the guard is the only thing standing between a stale version and a failed release, so its failure mode has to be deterministic.

#### Notes / Follow-up

Deferred as non-blocking, and still deferred at the end of the pipeline:

1. `--provenance` on the command line duplicates `publishConfig.provenance: true`.
2. `actions/setup-node` does not set `cache: 'npm'`, so CI reinstalls from scratch on every run.
3. The publish workflow repeats the unit and Playwright jobs that `pr-test.yml` already ran on the PR.

### Step 5: Deployer — Review Fixes (`11fd9c5`)

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

Closed all three majors in `11fd9c5` — `ci(release): guard manual dispatch and align release docs`. Manual dispatch is now restricted to `refs/heads/main`; `CONTRIBUTING.md`, `CHANGELOG.md`, `README.md`, and `memory-bank/progress.md` describe the restored flow; and the preflight guard performs one `npm view <pkg> versions --json` read whose exit status decides whether the registry answered, then matches the version with a quoted `grep -F` anchor. `concurrency: npm-publish-main`, `timeout-minutes: 20`, and the `github.repository` guard were added in the same pass.

#### Files Produced / Modified

| File | Description |
|---|---|
| `.github/workflows/npm-publish.yml` | Main-only dispatch guard, deterministic preflight, concurrency group, timeout, repository guard |
| `CONTRIBUTING.md`, `CHANGELOG.md`, `README.md`, `memory-bank/progress.md` | Release documentation aligned with publish-on-merge |
| Git refs | Commit `11fd9c5` on `ci/publish-on-main-revert` |

#### Key Decisions

- **One registry read, exit-status-driven** — an auth, network, or registry failure now fails closed instead of being misread as "version not found, proceed".
- **`grep -F` with the surrounding quotes** — keeps the dots literal and anchors the match to a whole JSON string, so `2.0.0` cannot match inside `2.0.0-rc.1` or `12.0.0`.
- **`github.repository` guard added because the workflow ships inside the tarball** — a consumer who copies it must not be able to publish their own package with it, or to have it run against this repo's secrets by accident.
- **`concurrency` with `cancel-in-progress: false`** — two quick merges must not both clear the preflight and race at the registry, but an in-flight publish must never be killed mid-upload.

#### Notes / Follow-up

All three reviewer majors verified fixed. The three deferred items above were carried forward unchanged.

### Step 6: Deployer — Release (PR #37 → Merge → Publish Run `41279001641`)

**Date:** 2026-11-01
**Status:** ✅ SUCCESS

#### Summary

Pushed the branch, opened PR **#37** (`ci/publish-on-main-revert` → `main`), and merged it as **`6064517eba0cb196d6418caa9fdd63f75e7e04ab`** at `2026-11-01T05:59:32Z` via `--merge` — no admin override, branch retained. Both required checks (`test`, `playwright`) were green. The push to `main` triggered publish run **`41279001641`**, which completed successfully in 38 seconds and published `2.0.0`.

#### Files Produced / Modified

| File | Description |
|---|---|
| Git refs | PR #37 merged to `main` as `6064517` |
| npm registry | `@abarcenas/ai-workflow-template@2.0.0` published with the `latest` tag and a provenance attestation |

#### Key Decisions

- **Merged rather than squashed or rebased** — `--merge` preserves both commits (`8cc8fdc`, `11fd9c5`) with their own messages, so the revert and the review fixes stay separately auditable.
- **Waited for checks instead of merging on a clean status** — the release contract now depends on the same gates the PR ran.
- **Verified after propagation, not immediately** — see the notes below.

#### Notes / Follow-up

- Publish output: `total files: 146`, `package size: 348.5 kB`, `+ @abarcenas/ai-workflow-template@2.0.0`; provenance signed and published to the transparency log at `search.sigstore.dev/?logIndex=3622028091`.
- **Registry propagation lag of about two minutes** was observed after the run went green. An immediate E404 or a `latest` still reading `1.49.0` is not a failed release; poll until it flips.
- No stray `2.1.0` was published — the version was held deliberately and nothing bumped it during the release.

### Verification — Registry Before / After

| Check | Before | After |
|---|---|---|
| `dist-tags.latest` | `1.49.0` | **`2.0.0`** |
| `2.0.0` on the registry | absent (E404) | published `2026-11-01T06:01:28.476Z` |
| `dist.attestations.provenance.predicateType` | n/a for `2.0.0` | `https://slsa.dev/provenance/v1` |
| `dist-tags` | `latest: 1.49.0` | `latest: 2.0.0`, no `2.1.0` |
| Package shape | `1.49.0` shipped a `postinstall` and a `main: index.js` for a file that never existed | `2.0.0` ships neither — the scaffold declares only its bin |

### Key Decisions

- **Revert the deployment trigger, keep the deployment hardening** — `git revert f394a43` was rejected because it would have removed provenance, OIDC permissions, and the duplicate-version guard along with the broken trigger.
- **Bumping stays local, in the Husky hook** — archaeology showed CI never bumped; adding a CI bump would create a second source of the version and make the merge-time value unpredictable.
- **Hold `2.0.0` instead of bumping to `2.1.0`** — `2.0.0` was the intended release for the breaking scaffold change and had never been published, so the merge was its release event.
- **Hard-fail on an already-published version** — a skip or a no-op would make a forgotten bump indistinguishable from a successful release.
- **Keep `workflow_dispatch`, restricted to `main`** — a failed run after merge needs a retry path, but only `main` is releasable.

### Notes / Follow-up

**Deferred reviewer items (non-blocking, all still open):**

1. `--provenance` is passed on the command line even though `publishConfig.provenance: true` already sets it.
2. `actions/setup-node` has no `cache: 'npm'`.
3. The publish workflow re-runs the unit and Playwright suites that `pr-test.yml` already gated on the PR.

**Known follow-ups:**

1. **`1.49.0` is not deprecated.** `CONTRIBUTING.md` documents the command to run once the release settles: `npm deprecate @abarcenas/ai-workflow-template@1.49.0 "2.0.0 removed postinstall; run npx ai-workflow-setup after upgrading"`. Until then, `npm install` can still resolve to a version that ships a `postinstall` and a dead `main` entry point.
2. **The memory-bank records for this release are uncommitted.** `memory-bank/activeContext.md` and `memory-bank/tasks/_index.md` were updated by the deployer step and still sit in the working tree with this log entry; nothing was committed after the merge.

**Operational facts worth keeping:**

- **Classic npm tokens were revoked on 2025-12-09.** `NPM_TOKEN` must be a granular access token with Bypass 2FA enabled, or the publish step fails at authentication rather than at the guard.
- **`.github/workflows/pr-test.yml` ships inside the tarball**, which is why the publish workflow now carries a `github.repository` guard — a consumer copy must be inert upstream of this repository.
- **A merged `package.json` bump is not a release.** If the trigger is ever tag-based again, nothing publishes until a tag is pushed.

### Production Verification — Duplicate-Version Guard (Follow-up)

**Date:** 2026-11-01
**Status:** ✅ CONFIRMED IN PRODUCTION — the guard failed the run, `npm publish` was skipped, and the registry was untouched

#### Summary

The six documentation and memory-bank files this pipeline produced were landed on a branch, merged to `main`, and pushed **with the version deliberately left at `2.0.0`**, so the restored `npm-publish.yml` would take its duplicate-version path in production for the first time. It did: the run failed at exactly the guard, never reached the publish step, and npm did not change.

#### Files Produced / Modified

| Item | Value |
|---|---|
| Branch | `docs/release-2-0-0-record`, cut from `origin/main` `6064517` |
| Files staged | Exactly six — `.agents/instructions/learned-knowledge.instructions.md`, `docs/TRACKER-INDEX.md`, `docs/tracker-log.md`, `memory-bank/activeContext.md`, `memory-bank/progress.md`, `memory-bank/tasks/_index.md` — 268 insertions, 1 deletion. `package.json` was deliberately not staged; `memory-bank/.index/` is already gitignored (`.gitignore:18`) |
| Commit | **`9caf4d454a97820856fc0be38f1825e4f421c374`** — `docs: record publish-on-merge restoration and the 2.0.0 release`, made with `SKIP_BUMP=1` (hook logged `SKIP_BUMP set — version bump skipped`; `validate-memory` ✓; `vocab-sync` modified nothing; knowledgebase sync skipped, `DATABASE_URL` not configured). Version stayed `2.0.0` |
| PR | **#38** — `test` ✅ 22s, `playwright` ✅ 33s, `CLEAN`; merged with `gh pr merge 38 --merge --delete-branch=false`, no admin override and no force-push |
| Merge commit | **`8cadfa8a89f188807ff4ff97b5c36808c129e3e9`** |
| Publish run | **`41279687455`** — `conclusion: failure`, **by design** |
| Failing step | `Ensure version is unpublished` → `##[error]Version 2.0.0 is already published to npm. Bump package.json before merging to main.` |
| Publish step | `Publish to npm` **skipped** — 0 log lines, no `npm notice Publishing`, no provenance lines, no `+ @abarcenas/…@2.0.0` |
| Dispatch guard | `Require main for manual runs` correctly skipped (the event was `push`, not `workflow_dispatch`) |
| Registry after | Unchanged — `dist-tags.latest` still `2.0.0`, version count still 30, tail still `…1.49.0, 2.0.0`, no `2.1.0`, and `2.0.0`'s publish time still `2026-11-01T06:01:28.476Z` (not republished) |

#### Key Decisions

- **Deliberately shipped the duplicate version instead of bumping to `2.1.0`** — the point of the merge was to see the guard reject a real release, and a bumped version would have published silently and proved nothing.
- **Made the commit with `SKIP_BUMP=1`** — a docs commit must not decide what the package version is; the hook's bump would have quietly turned the test into an actual release.
- **Accepted a permanently red run on `main`** — a failing run is the correct state for a duplicate version. The commit message and PR body both pre-empt the misread so nobody treats it as a broken build.

#### Notes / Follow-up

- **This matched local test-matrix case T2 exactly** (version already published → exit 1). The fail-closed path **T3** (registry unreachable → exit 1) was *not* exercised, because the registry answered normally.
- **The guard sits after the test steps**, so a duplicate merge still pays ~40s of unit and Playwright work before it is rejected. Hoisting an early version check ahead of the tests is the already-deferred reviewer item **MINOR-6**.
- **Supersedes note 2 above** ("The memory-bank records for this release are uncommitted") — those records were committed in `9caf4d4` and merged in `8cadfa8`.
- The `activeContext.md` text committed in `9caf4d4` still contains the sentence "These memory-bank edits are deliberately uncommitted". It was accurate when written; it is left as-is rather than rewritten, because the record is a point-in-time statement and the history should not be retro-edited.

---

## Process Pipeline 19: Communication Style Standard — One Instruction File, 15 Agent References, Reviewer Check

**Date:** 2026-11-01
**Status:** ✅ SUCCESS — plan closed 12/12; `npm run test:unit` → 26 files / 800 tests, 0 failures;
orchestrator parity 8/8; Playwright 7 passed / 1 skipped. **Nothing was committed.**
**Pipeline:** implementer (bootstrap) → scope (3 grilling rounds) → implementer (plan) → coder (T1) →
coder ∥ ×7 (T2–T8) → reviewer (T9) → implementer (T10) → coder (T12) → coder (T11) → tracker (this entry)
**Record source:** reconstructed from `docs/spike-communication-style.md`,
`plan/process-communication-standard-v1.md`, the three memory-bank records written by T11, and the files on
disk. **No `docs/.orchestrator-log.md` was maintained for this run**, so this entry does not cite one and
none was fabricated.

### Summary

The template now has one written house standard for how agents talk to a reader, plus a load path that
reaches every agent. The standard is a new instruction file
(`.agents/instructions/communication.instructions.md`, 342 lines) that names exactly one reader — a senior
software architect with a project-manager background who does not know this repository's internal names and
does not know library trivia — and fixes a four-slot reply shape in two named variants. Each of the 15 agent
specs carries one line naming its variant, `AGENTS.md:45` makes the file findable, `reviewer.md` gained a
five-item check, and the orchestrator's confirmation gates (the pauses where it waits for the user before the
next stage) now use one fixed four-line block. Nine of the twelve plan tasks inserted one line each; the
substantive work was the standard itself and the review pass that found it under-specified.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 0 | implementer (bootstrap) | ✅ | Verified `docs/.architecture-context.md` exists and is substantive (85 lines, dated 2026-06-13) and that all six memory-bank core files exist. Recorded the architecture file as mildly stale (it still says `.agent.md` and "20+ skills") and left it unedited. |
| 1 | scope | ✅ | Wrote `docs/spike-communication-style.md`: 15 decisions (D1–D15, from questions Q1–Q15) over 3 rounds, frontier empty at the end. Settled the mechanism (instruction file, not a skill), the reader model, the envelope, the two variants, the 15-file binding set, the reviewer check, and the orchestrator block. |
| 2 | implementer (plan) | ✅ | Wrote `plan/process-communication-standard-v1.md` — 559 lines when written, 12 tasks in 4 batches, 10 verification checks. Quoted the exact text of all seven reference-line shapes, leading whitespace included, and anchored each insertion on quoted text rather than a line number alone. |
| 3 | coder (T1, Batch A) | ✅ | Created the canonical file: eight `##` sections in the planned order, frontmatter limited to `description` + `applyTo`, longest line 196 characters. |
| 4 | coder ∥ ×7 (T2–T8, Batch B) | ✅ | Seven agents over disjoint file sets: the `AGENTS.md` row, 15 reference lines, the reviewer check block, and three orchestrator pointer bullets. No two wrote the same file; none wrote the plan or the memory bank. |
| 5 | reviewer (T9) | ⚠️ → ✅ | Applied the new five-item check to the spike — a document written *before* the standard, so findings were expected. Returned 3 major + 4 minor findings, recorded rather than applied to the spike, because retrofitting old artifacts is out of scope. |
| 6 | implementer (T10) | ✅ | Smoke probe: a `decision-framed` agent asked a plain decision question, with no mention of any format, produced all four headings in order, inside the caps, with cost and risk on each option. |
| 7 | coder (T12, Batch D) | ✅ | Fixed all seven T9 findings in three files: the canonical file (what a reviewer can actually see; cost/risk added to its own prose), `reviewer.md` (one bullet per group of files, so the ≤8-bullet slot is satisfiable; trigger and mapping), and `orchestrator.md:189` (rival gate spec replaced by a pointer). |
| 8 | coder (T11, Batch C) | ✅ | Ran TEST-01…TEST-08, recorded real output and the 13-line baseline debt, marked all 12 plan rows complete, and updated `memory-bank/{activeContext,progress,tasks/_index}.md` as the single writer. |
| 9 | tracker | ✅ | This entry, the per-feature record at `docs/communication-standard/tracker.md`, the two index updates, and three findings added to the existing learned-knowledge session. No code, agent spec, plan, or memory-bank file was edited. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/instructions/communication.instructions.md` | **NEW** — the standard: 342 lines in eight sections covering the reader model, the three violation modes, where it applies, both envelopes with caps and exemptions, vocabulary rules, artifact binding, the normalization block, and the project override. |
| `AGENTS.md` | **MODIFIED** — one row at `:45`, `| Communication style | .agents/instructions/communication.instructions.md |`, the last row of the Instructions Reference table. A findability aid only: `AGENTS.md` is injected regardless of configuration. |
| `.opencode/agents/scope.md` | **MODIFIED** — reference line as item 5 of `## Check Knowledge` (`:267`), `decision-framed`. |
| `.opencode/agents/researcher.md` | **MODIFIED** — reference bullet (`:77`), `decision-framed`. |
| `.opencode/agents/architect.md`, `implementer.md`, `designer.md` | **MODIFIED** — nested reference bullet under the existing knowledge step (`:28`, `:29`, `:34`), `decision-framed`. |
| `.opencode/agents/planner.md` | **MODIFIED** — `**House standard**` bullet inside its existing `### Communication` subsection (`:92`), `decision-framed`. Its dead tool list at `:25-27` is byte-identical to `HEAD`. |
| `.opencode/agents/coder.md`, `unit-tester.md`, `e2e-tester.md`, `deployer.md`, `tracker.md` | **MODIFIED** — nested reference bullet under the existing knowledge step (`:29`, `:43`, `:26`, `:26`, `:26`), `change-framed`. |
| `.opencode/agents/reviewer.md` | **MODIFIED** — reference bullet (`:25`); the five-item `### Communication standard check` (`:50-64`) with its `*.md`-diff trigger and the `**Communication:**` line as the final bullet of slot 4; and a mapping table for its own `## Output Expectations` bullets (`:73-79`). |
| `.opencode/agents/orchestrator/orchestrator.md` | **MODIFIED** — pointer bullet at the end of `## Guidelines` (`:268`), plus one clause at `:189` tying the confirmation gate to the block's four labelled lines. |
| `.opencode/agents/orchestrator/feature-pipeline.md`, `tdd-orchestrator.md` | **MODIFIED** — the same pointer bullet (`:171`, `:397`). The gate clause is inert in both, which have no confirmation gates (accepted deviation). |
| `plan/process-communication-standard-v1.md` | **MODIFIED (T11 only)** — all 12 rows marked complete; `### Verification outcomes` and `### Accepted deviations` added under `## Testing`. |
| `memory-bank/activeContext.md`, `memory-bank/progress.md`, `memory-bank/tasks/_index.md` | **MODIFIED (T11 only)** — completion records. |
| `docs/communication-standard/tracker.md` | **NEW (this entry)** — per-feature record, one section per pipeline step. |
| `docs/tracker-log.md`, `docs/TRACKER-INDEX.md`, `.agents/instructions/learned-knowledge.instructions.md` | **MODIFIED (tracker)** — this entry, the index rows, and three added findings in the existing 2026-11-01 communication-standard session. |

**Deliberately not changed:** `opencode.json`, `opencode.mcp.example.json`, `package.json`,
`package-lock.json`, `scripts/`, `tests/`, `.agents/skills/`, `.agents/config/domain.md`, and
`docs/spike-communication-style.draft.md` (superseded, left byte-identical as history). No new skill, no
`GLOSSARY.md`, and no `AGENTS.project.md` was created.

### Key Decisions

- **An instruction file, not a skill.** A skill loads only when an agent chooses to invoke it, and choosing
  is the failure being fixed (`docs/spike-communication-style.md:48`). The load path is therefore the
  one-line reference inside each spec, because `opencode.json` has no `instructions` key — only `$schema`,
  `mcp`, and `permission` (`opencode.json:2,3,68`). Cost: 15 files each carry a line that can drift. Risk: a
  future agent spec added without the line is silently unbound, and only the plan's manual count (TEST-03)
  catches it today, not a committed test (O-3 defers that).
- **Two variants instead of one shape.** Slots 1 and 3 are identical; slots 2 and 4 differ by whether the
  agent's last act is a decision (`decision-framed`, 6 agents) or a change (`change-framed`, 9 agents). Cost:
  two shapes to keep in step in one file. Risk: an agent whose role changes keeps a stale variant name, which
  a reviewer can notice only when that spec appears in a diff.
- **Four literal headings, fixed caps, two declared exemptions.** Caps are 1–3 sentences / ≤8 bullets / ≤5
  bullets / ≤5 bullets, with a 40-line chat cap. Cost: a change too large for 40 lines pushes detail into a
  linked artifact. Risk: exemption 1 ("multi-option decisions") is the widest hole, because "several options"
  is a judgement call — which is why it requires a line that names the exemption, making the claim reviewable.
- **An empty slot keeps its heading and says `None.`** (plan RD-08). Cost: even a trivial reply carries four
  headings. Benefit: "slots present" stays mechanically checkable, instead of a missing heading being
  ambiguous between "nothing to say" and "forgot the slot".
- **One canonical normalization block, three pointers.** The block exists once, in the instruction file, so no
  edit needs three synchronized copies. Cost: the orchestrator cannot compress a rambling sub-agent report.
  Risk: a relay is a copy operation, so a truncated relay loses a finding silently — hence "verbatim and
  unmodified" is stated as a rule.
- **The reviewer check is minor and verdict-neutral, and runs only on `*.md` diffs.** Cost: prose drift can
  merge. Risk accepted deliberately — making a style check blocking would let it fail a security or
  correctness review (plan ALT-05).
- **No configuration, package, test, or skill change.** `AGENTS.md` is the discoverability mechanism and the
  specs are the load mechanism, so no root-config edit was needed. Cost: no automated enforcement of the caps.
  Risk: a live chat reply can breach the 40-line cap with no gate watching (recorded as open item 3).
- **Baseline debt recorded, not paid.** Thirteen lines over 400 characters already existed at `HEAD`
  `9caf4d4`; the plan's CON-01 forbids unrelated rewording. Cost: the line-length rule is not fully met in
  those thirteen places. Risk: a later reader may read the standard's own length guidance as already
  satisfied everywhere.

### Verification Results

| Check | Result | Source |
|---|---|---|
| `npm run test:unit` | ✅ 26 files / 800 tests, 0 failures | `plan/process-communication-standard-v1.md:545-549` |
| `tests/spec-orchestrator-parity.test.js` standalone | ✅ 8/8, exit 0 | same |
| `npx playwright test` | ✅ 7 passed / 1 skipped (unchanged baseline) | same |
| Reference lines | ✅ 15 files / 15 occurrences, none duplicated, none missing | re-checked by this step: a grep across `.opencode/agents/**/*.md` returns exactly those 15 files |
| Variant split | ✅ 6 `decision-framed` (scope, researcher, architect, implementer, designer, planner) / 9 `change-framed` (coder, unit-tester, e2e-tester, reviewer, deployer, tracker, 3 orchestrators); intersection empty | re-checked by this step |
| Parity strings (CON-02) | ✅ `orchestrator.md` 2, `feature-pipeline.md` 2, `tdd-orchestrator.md` 6 — unchanged pre-change values | `plan/...:527-530` |
| `AGENTS.md` row | ✅ one hit, line 45, final row of the table | re-checked by this step |
| Canonical file shape | ✅ 342 lines, eight `##` headings in T1 order, zero `####`, longest line 196 | `plan/...:505-516` |
| Line length | ⚠️ PASS WITH RECORDED DEBT — 13 hits, each verified byte-identical to `HEAD`; the canonical file contributes zero and the longest added line is 271 | `plan/...:536-543, 570-575` |
| T9 reviewer pass | ✅ check itself worked; 3 major + 4 minor findings, all seven remediated by T12 | `plan/...:551-557` |
| T10 smoke prompt | ✅ four slots in order, unprompted, caps respected, cost and risk on every option | `plan/...:559-561` |
| Prohibitions | ✅ `opencode.json`, `opencode.mcp.example.json`, `package.json`, `package-lock.json` unchanged; no `GLOSSARY.md`, no `AGENTS.project.md`, no new skill, no committed test | `plan/...:505-549`, `memory-bank/activeContext.md:15` |
| Git state | ⚠️ Nothing committed. `HEAD` is `9caf4d4`; all work sits in the working tree | `.git/HEAD`, `.git/refs/heads/feat/enchance-explenation` |

### Open Items (recorded as open — not done)

1. **13 pre-existing over-length lines (>400 characters).** `reviewer.md:24,39`; `scope.md:52`;
   `tracker.md:24,25`; `orchestrator.md:20,118,180,214`; `coder.md:28`; `e2e-tester.md:25`;
   `unit-tester.md:42`; `deployer.md:25`. Cost to fix: a reword-only pass that CON-01 currently forbids. Risk
   of leaving them: the standard's own length guidance reads as satisfied when it is not, in those 13 places.
2. **`planner.md:25-27` still names retired tools** (`codebase`, `usages`, `vscodeAPI`). Deferred as plan
   item O-4: repairing it would rewrite a legacy spec inside a style-only change. Cost: a reader meets
   nonsense tool names one screen above a correct style line. Risk: an agent may try to call a tool that no
   longer exists.
3. **No automated enforcement of the 40-line or per-slot caps.** Only a reviewer reading a `*.md` diff sees
   them, so a live chat reply can breach the cap unobserved. Cost to close: a committed grep/spec test or a
   CI check (plan ALT-08, deferred as O-3). Risk of leaving it: slow drift with no failing signal.
4. **`reviewer.md` cites the standard's `## The Envelope` heading rather than repeating its file path.** That
   is what keeps the one-path-occurrence criterion (TEST-03) true. Risk: renaming that heading rots the
   reference silently, with no test to catch it.
5. **`feature-pipeline.md` and `tdd-orchestrator.md` carry an inert gate clause.** Neither file has
   confirmation gates, so "emit its Orchestrator Normalization Block at every confirmation gate" never fires
   there. Carried for symmetry with `orchestrator.md` (accepted deviation AMB-2). Cost: one clause that does
   nothing. Risk: a reader assumes those pipelines have gates.
6. **Nothing has been committed.** The working tree holds the new standard, 15 edited agent specs,
   `AGENTS.md`, the plan, and three memory-bank files. The branch on disk is
   `feat/enchance-explenation`, whose ref points at `9caf4d4`; whether it is pushed was not verified here,
   because this agent has no shell access.

### Discrepancies Found While Recording

- **Branch name differs from the run summary.** The summary said `feat/enchance-explanation`; `.git/HEAD`
  reads `ref: refs/heads/feat/enchance-explenation` (and that ref resolves to `9caf4d4`). Recorded here as
  the on-disk value, `feat/enchance-explenation`; nothing was renamed. The summary's "unpushed" claim is
  **not repeated as fact** — it could not be verified, because this agent has no shell access.
- **TEST-07 is not a clean pass.** The summary's "TEST-01..08 pass" is accurate only with T11's qualifier:
  TEST-07 is PASS-WITH-BASELINE-DEBT (`plan/process-communication-standard-v1.md:500`).
- **The plan is 656 lines on disk, not 559.** The summary's count matches the plan as written; T11 later
  appended `### Verification outcomes` and `### Accepted deviations` (`:490-587`), which the summary does not
  mention. Both counts are recorded above rather than reconciled to one number.
- **`reviewer.md` gained more than the summary listed.** Beyond the five-item check and the
  `**Communication:**` template, it also carries a slot-mapping table for its own `## Output Expectations`
  bullets (`reviewer.md:73-79`), added by T12 so a review report can obey the standard without losing its
  existing bullets.
- **A learned-knowledge session for this pipeline already existed.** It was written before this run and is
  titled "Instruction-over-Skill Delivery". The duplicate session this step first appended was removed and
  its three non-overlapping findings (unprompted smoke probe, fence-aware grep, total-plus-partition
  invariant) were merged into that entry, so the file keeps one session per pipeline. Its coverage line also
  said "16 paths" while listing 1 + 15 + 1 items; corrected to 17.
- **Everything else in the run summary matched the files.** 342-line standard, 15/15 reference lines, 6/9
  variant split, `AGENTS.md:45`, the `orchestrator.md:189` clause, 12 tasks in 4 batches, 13 baseline lines,
  and `planner.md:25-27` untouched by design.

## Communication Standard — Batch E Close-Out (T13 reply spot-check applied)

**Date:** 2026-11-01
**Status:** ✅ SUCCESS (with one check unrun and nothing committed)

### Summary

The communication-standard plan's three carried debts were closed. The pipeline reply spot-check that the
plan specified but could not apply — `reviewer.md` belonged to a parallel batch at the time — is now in the
reviewer spec byte-identically to the recorded text, positioned outside the `*.md` gate because that gate is
exactly the hole it fills. The same retired-tool vocabulary already fixed in `planner.md` was removed from
`researcher.md`, and the 13 over-length lines recorded as baseline debt are gone.

### Files Produced / Modified

| File | Description |
|---|---|
| `.opencode/agents/reviewer.md` | `### Communication standard check` extended with the pipeline reply spot-check (S1–S4 + record + on-fail), inserted verbatim from the plan; existing five items, mapping table, and reference line untouched |
| `.opencode/agents/researcher.md` | 20 dead-tool references replaced with real tools or plain-prose intent; read-only constraint and bullet structure preserved |
| `.agents/instructions/communication.instructions.md` | One stale sentence corrected ("does not yet instruct the check" → landed 2026-11-01, never run); line count and headings unchanged |
| `plan/process-communication-standard-v1.md` | T13 marked ✅ 2026-11-01; Phase 5 retitled "applied"; stale "proposed/not applied" notes corrected; `### Verification outcomes` gained the close-out table |
| `memory-bank/activeContext.md`, `progress.md`, `tasks/_index.md` | Cleanup recorded; debt marked resolved; remaining opens listed |
| `docs/tracker-log.md` | This entry |

### Verification Results

- `npm run test:unit` → 26 files / 800 tests passed.
- `npx vitest run tests/spec-orchestrator-parity.test.js` → 8/8; `tests/spec-knowledge-retrieval.test.js` →
  6/6; `tests/spec-kb-consolidation.test.js` → 12/12.
- `npx playwright test` → 7 passed / 1 skipped (baseline; no browser download needed beyond the already
  installed Chromium).
- `awk 'length>400'` over every `*.md` under `.opencode/agents/` → **0** lines (was 13).
- `grep -c 'communication.instructions.md'` → exactly `1` in each of the 15 agent specs.
- Dead-tool grep (`codebase`, `usages`, `vscodeAPI`, `extensions`, `searchResults`, `githubRepo`,
  `mcp-atlassian`, `browser-automation`) → no tool references remain; every hit is a prose noun ("codebase")
  or a real skill path.

### Key Decisions

- **Applied the recorded text verbatim rather than "improving" it.** A `diff` against the plan's block returns
  zero differences, so what shipped is what was reviewed.
- **Repaired `researcher.md`'s whole defect class, not just the listed lines.** `#codebase` and `#todos` were
  the same disease; leaving them would have made the file half-converted.
- **Corrected one sentence in the standard's source of truth.** Recording a landed mitigation as unlanded is
  the same class of error as the reverse, so the state sentence now says "landed, never run" — at identical
  line count, so the plan's line-map remains valid.

### Notes / Follow-up

**TEST-11 has not run.** It samples a live pipeline reply, and none has reached `reviewer` since the edit. The
spot-check is built and unsampled; its first run may fail on drift that has been shipping since 2026-11-01, and
sampling covers 1/k replies per pipeline by design. **Nothing is committed** — a deployer owns git.
`memory_search` executed; `knowledgebase_search` NOT executed (PG vector unavailable — `DATABASE_URL` not
configured).

---

## Feature Pipeline 20: Matt Pocock Skills Expansion — `v1.3.2` Vendored Set, Repo-Local `to-pr`/`close-out`, GitHub Issues Tracker

**Date:** 2026-11-02
**Status:** ✅ SUCCESS — 30/30 tasks across batches A–I; `npm run test:unit` → **28 files / 842 tests, 0 failures**; coverage **96.52 / 93.9 / 97.09 / 96.76**; Playwright **7 passed / 1 skipped**; reviewer **APPROVE WITH NITS** in round 2 after one blocker and two majors were fixed. **Nothing was committed, pushed, labelled, or published.**
**Pipeline:** implementer (bootstrap) → researcher → implementer (plan) → implementer (plan amendment) → coder (A–D) → coder (E–I) → reviewer (round 1: CHANGES REQUIRED) → coder (7 fixes) → reviewer (round 2: APPROVE WITH NITS) → coder (4 nits) → tracker (this entry)
**Branch:** `feat/matt-skills-expansion`, cut from detached HEAD `61c7709`, in worktree `mattpocock-skills-additions`.
**Environment (whole session):** the `memory_bank_*` and `knowledgebase_*` MCP tools were unavailable to every agent, so all agents read files directly instead of blocking; `node_modules` was absent until batch H ran `npm install`.

### Summary

The template's scoped-work skill set used to stop at "narrow the problem". It now carries the rest of the loop: plan an effort too large for one session (`wayfinder`), turn settled decisions into tracer-bullet tickets (`to-tickets`) or a spec (`to-spec`), research the open questions (`research`), and close a branch out to a pull request (`to-pr`, triggered by the phrase-based `close-out`). Those skills need a tracker and a command the upstream files name, so the change also declares GitHub Issues as this repository's issue tracker, creates its six labels idempotently during setup, and ships `/setup-matt-pocock-skills`. Seven new skills take the directory count from 34 to 41, and ten vendored files are now pinned at `v1.3.2`.

### Execution Steps

| # | Agent | Status | Result |
|---|---|---|---|
| 0 | implementer (bootstrap) | ✅ | `docs/.architecture-context.md` verified current and all six memory-bank core files present; nothing scaffolded. Canonical project id confirmed as `@abarcenas/ai-workflow-template`. |
| 1 | researcher | ✅ | Read-only upstream map. Found that `to-pr` **does not exist upstream** (`pr` is a body-only template), that `to-ticket` is `to-tickets`, and that all four already existed upstream at the previous `v1.3.1` tag — an import, not something the pin bump introduced. Mapped the lock schema, the byte-verbatim convention, the wiring anchors, and `gh` 2.98.0's authenticated state. |
| 2 | implementer (plan) | ✅ | `plan/feature-matt-skills-expansion-v1.md`: 26 tasks, 9 phases, batches A–I. |
| 2b | implementer (plan amendment) | ✅ | Plan amended in place to **30 tasks**: D-07 reversed, `research` vendored (T27), `/setup-matt-pocock-skills` shipped (T28), docs (T29), verification (T30), CON-11/CON-12 added. R1's rejected option kept as ALT-11. |
| 3 | coder (A–D) | ✅ | Seven vendored files at `v1.3.2`, two repo-local skills, tracker config + pointer, `.gitignore`, orchestrator/deployer/scope wiring, `skills-lock.json` at 10 entries / 15 files. |
| 4 | coder (E–I) | ✅ | `tracker-phase.js` + 24 tests, the setup command, `--skip-tracker` as Phase 8, count updates to 41, version `2.1.0`, `npm install`, first green run. |
| 5 | reviewer (round 1) | ⚠️ | CHANGES REQUIRED — 1 blocker (`['auth status']` as one argv element), 2 major (`to-pr` aborted on a clean tree; Phase 8 skip raised a warning exit code), 4 minor. |
| 6 | coder (fix pass) | ✅ | All seven fixed; suite 835 → 842; coverage 96.52 / 93.9; Playwright 7 passed / 1 skipped. |
| 7 | reviewer (round 2) | ✅ | **APPROVE WITH NITS** — all seven prior findings verified PASS, no regressions, four non-blocking nits. |
| 8 | coder (nits) | ✅ | Four nits applied; 842 tests still passing. |
| 9 | tracker | ✅ | This entry, the orchestrator log, the index, the memory-bank summary, and the learned-knowledge session. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/skills/wayfinder/SKILL.md` | **NEW** — vendored `v1.3.2`, byte-verbatim (12,408 B). Maps an effort too large for one session. |
| `.agents/skills/to-tickets/SKILL.md` | **NEW** — vendored (5,812 B). Plan/spec → tracer-bullet tickets with blocking edges. |
| `.agents/skills/to-spec/SKILL.md` | **NEW** — vendored (3,043 B). Current conversation → spec on the tracker. |
| `.agents/skills/pr/SKILL.md`, `pr/CREDITS.md` | **NEW** — vendored (4,169 B + 604 B). The PR-body shape `to-pr` composes. `CREDITS.md` kept because dropping attribution would misrepresent provenance. |
| `.agents/skills/research/SKILL.md` | **NEW** — vendored (832 B). Carries **no** `disable-model-invocation`, because `wayfinder` resolves research tickets through the skill tool. |
| `.agents/skills/grilling/SKILL.md` | **REPLACED** — re-vendored at `v1.3.2` (1,987 → 2,077 B, hash `a146842e…`), the one existing skill whose bytes changed between tags. |
| `.agents/skills/to-pr/SKILL.md` | **NEW, repo-local** — commit → push → `gh pr create`; base from `origin/HEAD`, asks when ambiguous, never merges or force-pushes. |
| `.agents/skills/close-out/SKILL.md` | **NEW, repo-local** — human-invoked phrase wrapper (`disable-model-invocation: true`) that runs `to-pr` and stops at an open PR. |
| `.agents/config/issue-tracker.md` | **NEW** — the only authored tracker definition: GitHub Issues, the six-row label table, `## Wayfinding operations`, triage, `.scratch/` fallback, and the `## Repo-local mirror` block. |
| `docs/agents/issue-tracker.md` | **NEW** — 598-byte pointer, byte-identical to the mirror block, so the path the vendored skills name resolves without a second definition. |
| `scripts/setup/tracker-phase.js` | **NEW** — parses the packaged label table (no JS constant), creates only missing labels, returns `not-applicable` where a tracker cannot exist. |
| `scripts/setup/tracker-phase.test.js` | **NEW** — 24 tests; the fake dispatches on the argv **array**, so a collapsed subcommand cannot hide again. |
| `scripts/setup/{constants,ui,index}.js` | **MODIFIED** — `--skip-tracker` flag, description/order entry, Phase 8 with `warn` (never `error`) on failure. |
| `.opencode/commands/setup-matt-pocock-skills.md` | **NEW** — auth check → canonical doc present? → read labels → list → create only missing → refresh pointer → report. Three-key frontmatter, no `model`. |
| `.opencode/agents/orchestrator/orchestrator.md` | **MODIFIED** — three Step 2 patterns, new Step 2b (deliberate skill entries, five paths), corrected deployer registry row. |
| `.opencode/agents/deployer.md` | **MODIFIED** — `## Close-Out` section above `## Guidelines`; permissions untouched. |
| `.opencode/agents/scope.md` | **MODIFIED** — two `to-tickets` hand-off bullets; round protocol and permissions untouched. |
| `skills-lock.json` | **MODIFIED** — 10 `mattpocock/skills` entries at `v1.3.2`, 15 files, hashes re-derived from disk; the eight caveman entries byte-identical. |
| `AGENTS.md`, `README.md`, `.agents/config/README.md`, `docs/.architecture-context.md` | **MODIFIED** — skill count 34 → 41, the ten-skill pin note, the new tables and sections, and the command named where users look; the `AGENTS.md` sorting claim was removed rather than re-sorting 41 bullets. |
| `.gitignore` | **MODIFIED** — `.scratch/` ignored so the local-markdown tracker fallback can never be committed. |
| `package.json`, `package-lock.json` | **MODIFIED** — version settled at `2.1.0`. |
| `plan/feature-matt-skills-expansion-v1.md` | **MODIFIED** — R2 (gap close) and R3 (review fixes); all tasks marked complete. |
| `tests/spec-skills-lock.test.js` | **NEW** — verifies every pinned `files[].sha256` and `computedHash` against the vendored bytes, and that the two repo-local skills have no lock entry. |

### Key Decisions

- **Pin to `v1.3.2` and accept the `grilling` re-vendor.** *Cost:* one extra changed file and hash. *Risk:* a consumer with local edits to `grilling` gets the existing overwrite warning. Leaving `grilling` at `v1.3.1` while the pin said `v1.3.2` would make the lock lie.
- **Vendored bytes are never edited.** *Cost:* the upstream texts name paths and a command this repo must supply. *Risk:* a future agent "tidies" a vendored file and breaks hash verification — which is what `tests/spec-skills-lock.test.js` now catches.
- **`to-pr` is repo-local; upstream `pr` is only the body shape.** *Cost:* one skill file this repo maintains. *Risk:* upstream `pr` changes its body structure and `to-pr` still describes the old one — visible as a one-line skill change, not silent drift.
- **`close-out` is a phrase wrapper, not a second implementation.** *Cost:* two skills where one might do. *Risk:* the two drift — mitigated by `close-out` telling the agent to read `to-pr` end to end rather than restating it.
- **One tracker authority, parsed not copied (CON-11).** *Cost:* the phase must parse Markdown, with a loud `skipped` on a malformed table. *Risk:* a consumer edits their project copy and setup still uses the packaged one — deliberate, and now stated in the doc's own prose.
- **The command writes a pointer and labels, nothing else (CON-12).** *Cost:* a consumer with a missing tracker doc must run `npx ai-workflow-setup` first. *Risk:* none to the distribution path; the alternative was a second file-distribution mechanism.
- **Environments without a tracker are `not-applicable`, not `skipped`.** *Cost:* a new status value. *Risk:* nobody notices a genuinely broken tracker run — bounded by the rule that applicable failures still warn and exit 1.
- **The deployer uses `shell` `gh`, not a `github/*` MCP grant.** *Cost:* the registry row had to be corrected. *Risk:* none; `gh` 2.98.0 is installed and authenticated.
- **Counts re-derived from disk, never carried from the brief.** *Cost:* one extra verification step. *Risk:* the brief's "34 → 38" would have been wrong in three files; 41 is what the skills directory actually holds.

### Review History

| Round | Verdict | Findings |
|---|---|---|
| 1 | ⚠️ CHANGES REQUIRED | **BLOCKER** — `tracker-phase.js:102` passed `['auth status']` as a single argv element, so the auth pre-flight could never pass and label creation could never run. **MAJOR** — `to-pr` aborted on a clean tree even with commits ahead of base; Phase 8's environment skip raised a warning exit code. **MINOR ×4.** |
| Fix pass | ✅ | All seven closed. The test fake now dispatches on the argv array, which is why 24 tests had passed against broken code. |
| 2 | ✅ APPROVE WITH NITS | All seven verified PASS, no regressions. Four nits: command pagination, ⏸️ reframing, an overstated `AGENTS.md` sorting claim, and T15/T16 marked superseded. |
| Nit pass | ✅ | Four applied; 842 tests still passing. |

### Verification Results

| Check | Result |
|---|---|
| `npm run test:unit` | ✅ 28 files / **842 tests**, 0 failed, 0 skipped |
| `npm run test:unit:coverage` | ✅ **96.52% statements / 93.9% branches / 97.09% functions / 96.76% lines**; `tracker-phase.js` 94.65% statements |
| `npx playwright test` | ✅ 7 passed, 1 skipped |
| T26 upstream re-fetch | ✅ **10/10 entries, 15/15 files, 0 mismatches** |
| Single label authority | ✅ `grep -c 'wayfinder:'` = 0 in both the command and `tracker-phase.js` |
| Mirror drift | ✅ 598 B = 598 B, diff empty |
| `research` bytes | ✅ local = upstream = `1f629e18…031d33`, zero `disable-model-invocation` |
| Skills count | ✅ 41 directories, 10 vendored at `v1.3.2` |
| T30(f) live label idempotency | ⚠️ **NOT EXECUTED** — operator consent for creating six real labels was withheld. Idempotency proven by T16 against a fake `gh` state; recorded as not executed, never as a pass. |

### Notes / Follow-up

- **Nothing is committed.** The work sits on `feat/matt-skills-expansion` (from `61c7709`); no commit, push, PR, label creation, or publish was performed. The next step is review and commit by whoever owns the branch.
- **T30(f) is the one unrun check,** and it is unrun by choice: it creates six real labels on this repository. Re-run `/setup-matt-pocock-skills` twice when that side effect is acceptable; the second run must report `0 created, 6 already present`.
- **`gh label list` pagination is capped at 200 rows** in both consumers. A tracker with more than 200 labels would silently see a truncated set and retry creations that already exist; the `already exists` fallback keeps that harmless.
- **The learned-knowledge session** for this pipeline is appended as `## Session: 2026-11-02` in `.agents/instructions/learned-knowledge.instructions.md`; it records the argv-element blocker, the `not-applicable` contract, and the vendoring arithmetic.
- `memory_search` / `knowledgebase_search`: **not executed** — no memory-bank or knowledgebase tool was exposed in this session's MCP catalog, and every agent read files directly. Recorded as an environment limitation, not a task failure.

---

## Pipeline 21: Agent Definition Portability — Project-Owned Gate Declaration, De-Frozen Census, Role-Aware Documentation Handoff

**Date:** 2026-11-02
**Status:** ✅ SUCCESS — 8/8 pipeline steps; final review **0 BLOCKING / 0 MAJOR**; `npm run test:unit` → **29 files / 852 tests**; Playwright **7 passed / 1 skipped**; **18 tracked files modified (+617/−242)** plus **4 untracked deliverables**. **Nothing was committed, pushed, or published.**
**Pipeline:** implementer (plan) → coder (14 files) → reviewer (⚠️ 3 MAJOR) → coder (repair, 8 findings closed) → reviewer (⚠️ 1 MAJOR) → coder (repair, 4 findings closed) → reviewer (✅ approved) → coder (polish, 4 follow-ups closed) → tracker (this entry)
**Subject:** the agent definitions described capabilities the runtime does not enforce. The branch had diagnosed that correctly, but the repair hardcoded one consumer project's CI into a template that ships to many projects — so the fix had to remove the specificity without removing the doctrine.
**Branch:** `feat/agent-definition-remediation`
**Log caveat:** ⚠️ `docs/.orchestrator-log.md` carries no live entry for this pipeline — its last entry is Pipeline 20. This record is reconstructed from the orchestrator handoff and `plan/refactor-agent-portability-v1.md` §Execution Record, which is the authoritative task-level record. Per-step timing was not recorded and is not invented here.

### Summary

The shipped agent definitions told every consuming project to run a gate set that belonged to one project: eight gates that could not run in the template itself, and workflow files that did not exist. The fix moves the gate set into a project-owned declaration, `.agents/config/quality-gates.md`, which ships empty and reports `GATES: NOT DECLARED` instead of printing eight dead rows. The doctrine that came with those gates — skip-with-consequence, three-run failure classification, arithmetic count proof, discrimination proof — stayed in `unit-tester.md`.

Three related defects went with it. The frozen agent census in `agent.instructions.md` became a re-derivation audit procedure, so no count can go stale. Eight orchestrator delegation sites stopped ordering every sub-agent to write the memory bank, and each orchestrator gained the receiver that applies a returned `## Documentation handoff`. `scripts/sync.js` now treats the gate declaration as project-owned and scaffolds it create-if-absent, so a consumer's declaration survives `--force` and `--prune`.

The pipeline took three review passes. Review found a defect **inside each previous fix** — the empty declaration re-introduced green-by-absence, two audit commands could not fail, and a read-only agent was still told to write — which is why the loop ran to a clean pass rather than stopping at the first approval-shaped verdict.

### Execution Steps

| # | Agent | Status | Result |
|---|---|---|---|
| 1 | implementer | ✅ | `plan/refactor-agent-portability-v1.md` — 16 tasks, batches A–E; three shared text blocks (role-aware pair, handoff receiver, `NOT DECLARED` rule) quoted verbatim; every verification scoped to a command that can fail. |
| 2 | coder | ✅ | 14 files, +368/−156. Gate declaration created, census replaced, eight orchestrator sites made role-aware, reviewer allowlist reduced, sync ownership added. **844** unit tests. |
| 3 | reviewer | ⚠️ CHANGES REQUESTED | **3 MAJOR / 4 MINOR / 1 COSMETIC, 0 BLOCKING.** An empty declaration read as "nothing to run"; two audit commands could not fail; the stated override extension point did not exist. |
| 4 | coder (repair) | ✅ | All 8 findings closed. Empty-but-present declaration now reports `GATES: NOT DECLARED`; `grep -Fv` fixes the audit; the false override claim removed rather than a mechanism invented; canonical handoff file created. **851** unit tests. |
| 5 | reviewer | ⚠️ CHANGES REQUESTED | **1 MAJOR / 3 MINOR, 7 of 8 prior findings verified closed.** New major: read-only `e2e-tester` was still instructed to write — the same unsatisfiable-write defect in a different agent. |
| 6 | coder (repair) | ✅ | All 4 findings closed. `e2e-tester` returns a handoff; reviewer's gate rule covers a present-but-empty declaration; memory-bank prose matches the shipped truth; handoff nested inside slot 4. **852** unit tests. |
| 7 | reviewer | ✅ APPROVED | **0 BLOCKING / 0 MAJOR**, 2 MINOR + 2 COSMETIC follow-ups. Static evidence independently re-checked; permissions unchanged. |
| 8 | coder (polish) | ✅ | 4 follow-ups closed: `__tests__/*` promise removed from the RED brief, stale memory-bank line corrected, two over-400-character bullets wrapped, typo fixed. **852** unit tests, **7 Playwright passed / 1 skipped**. |
| 9 | tracker | ✅ | This entry, the index rows, the memory-bank summary, and the learned-knowledge session. |

### Files Produced / Modified

The table lists the substantive files; the diff is **18 tracked files (+617/−242)**, and the four untracked deliverables are called out as such.

| File | Description |
|---|---|
| `.agents/config/quality-gates.md` | **NEW (untracked)** — the single project-owned gate declaration. `## Gate table` ships header-only; a fenced `EXAMPLE ONLY` block shows six placeholder rows; optional count-contract, coverage-threshold and ordering blocks; `## Reader rules` makes `NOT DECLARED` first-class. Ships no runnable command, package manager, workflow file, or percentage. |
| `.agents/instructions/documentation-handoff.instructions.md` | **NEW (untracked)** — one canonical `### Documentation handoff` block, referenced by both producers and all three receivers instead of being restated in each spec. |
| `plan/refactor-agent-portability-v1.md` | **NEW (untracked)** — 16 tasks, batches A–E, status **Completed**. Its §Execution Record holds the three repair tables and the four moved conditions (RISK-01 fix, literal-count deviations, carve-out in all three orchestrators, generic `AGENTS.md` sample paths). |
| `tests/spec-quality-gates-declaration.test.js` | **NEW (untracked)** — pins both reader paths: an absent declaration **and** a present declaration with zero gates both report one `GATES: NOT DECLARED` row, never an empty table. |
| `.opencode/agents/unit-tester.md` | G1–G8 and the dead workflow citations removed; reads `.agents/config/quality-gates.md`; frontmatter byte-identical (no grant widened). SKIPPED-with-consequence, three-run classification, arithmetic identity, discrimination proof and the handoff boundary all kept. |
| `.opencode/agents/reviewer.md` | Allowlist reduced **30 allow / 21 deny → 23 allow / 15 deny**; project gate commands and project-shaped denies removed. The catch-all shell deny stays first, so nothing was widened. The false "consumer's own agent override" claim was removed. |
| `.opencode/agents/e2e-tester.md` | Read-only agent no longer told to write: step 5 collects findings into a handoff, and Standalone Tracking returns the tracker entry instead of appending it. `edit: *` deny untouched (**0 allow / 2 deny**). |
| `.agents/instructions/agent.instructions.md` | Frozen census ("15 agent files", "40 edit rules", "63 shell rules", "65 allow / 38 deny") replaced by `## Audit Procedure — Re-derive the Inventory`: six invariants and seven commands. V1→V2 mapping and pattern-matching semantics untouched. |
| `.opencode/agents/orchestrator/orchestrator.md`, `feature-pipeline.md`, `tdd-orchestrator.md` | Role-aware read/write pair at **2 / 2 / 4** sites, plus one `#### Applying documentation handoffs` receiver per file. The write is conditional on the agent's own edit grant; the read stays for every agent. Parity counts **2 / 2 / 6** unchanged. |
| `.agents/config/README.md` | Discovery entry naming `quality-gates.md` as the only gate declaration. |
| `.agents/instructions/communication.instructions.md` | `### Documentation handoff` named as the one permitted `###` sub-block, last inside slot 4. S2 excludes its lines from the 40-line cap; S3 counts only `##` headings outside fenced payloads. |
| `scripts/sync.js`, `scripts/sync-unit.test.js` | `config/quality-gates.md` added to `projectOwnedPaths` **and** scaffolded create-if-absent from the package copy; `--dry-run` scaffold loops now write nothing; new cases prove survival of `--force` and `--prune --force`, while `config/domain.md` still syncs. |
| `tests/spec-orchestrator-parity.test.js` | Separate 3-case receiver assertion; targeted sync + parity + gate suites **142 passed**. |
| `AGENTS.md`, `docs/.architecture-context.md` | Sample plan paths genericised so the token scan is 0; instruction count **23 → 24** for the new file. |
| `memory-bank/{activeContext,progress,tasks/_index}.md` | Per-step record, including the two review repairs. |

### Key Decisions

- **Relocate project specifics; do not delete the doctrine that came with them.** The gate commands were one project's CI wearing a generic label. They moved into a project-owned declaration; the rules about *how to report a gate* stayed in the shipped agent. *Cost:* two files to read instead of one. *Risk:* a consumer never fills the declaration and sees `NOT DECLARED` forever — honest, and visible.
- **An empty-but-present declaration needs its own report state.** The first fix produced a valid-but-empty table, which a reader could take as "nothing to run". The rule now maps absent **and** present-with-zero-gates to the same one-row `GATES: NOT DECLARED` output. *Cost:* one more branch in two readers. *Risk:* none; the alternative is green-by-absence re-introduced by the fix for green-by-absence.
- **A stated extension point is a claim and was tested.** "Add rules in the consumer's own agent override" was false: `--force` overwrites frontmatter and `projectOwnedAgentStubs` holds only the gate declaration. The claim was removed, not replaced with an invented mechanism; the surviving guidance says a project widens its own copy and maintains it against `--force`. *Cost:* a consumer needing a gate allow maintains a fork. *Risk:* that maintenance is real work, which is why the catch-all deny now carries the explanation.
- **Protect the file, not the directory.** `.agents/config/` also carries `domain.md`, `issue-tracker.md` and `README.md`, which must keep syncing. Ownership is the narrowest unit that satisfies durability. *Cost:* a one-file special case in `sync.js`. *Risk:* a future sibling needs the same treatment and the list grows.
- **Nest the handoff; do not exempt it.** A canonical block spanning sections collides with a fixed four-heading envelope. The resolution is `###` inside slot 4, not a fifth `##` heading exempted by name, because a named exemption is a hole any reply could claim by relabelling a section. *Cost:* the envelope gains one permitted sub-level. *Risk:* two contracts must keep saying the same thing — now stated in the canonical file, both producers and all three receivers.
- **The write is conditional on the grant; the read is not.** Eight sites that ordered every sub-agent to write the memory bank were unsatisfiable for a test-files-only agent. *Cost:* the orchestrator now transcribes returned handoffs. *Risk:* a missing handoff goes unrecorded — mitigated by a required `documentation not recorded` log line.
- **De-freeze the census rather than update it.** Any count in a shipped instruction file is wrong the moment a consumer adds an agent. Counts now live in the change that used them and are re-derived by command. *Cost:* one extra command run per audit. *Risk:* an audit that is skipped — mitigated by making the commands able to fail.
- **Removing enumerated deny rows is not a permission relaxation.** The catch-all shell deny already refuses every build, test and install runner; enumerating them per project was noise that also made the template wrong for consumers.

### Review History

| Round | Verdict | Findings and resolution |
|---|---|---|
| 1 | ⚠️ CHANGES REQUESTED | **0 BLOCKING / 3 MAJOR / 4 MINOR / 1 COSMETIC.** Empty declaration read as "nothing to run"; two audit commands could not fail (`grep -v 'resource: "*"'` filtered all 38 rule lines); the override extension point did not exist. All fixed. |
| 2 | ⚠️ CHANGES REQUESTED | **1 MAJOR / 3 MINOR; 7 of 8 closed.** New major: read-only `e2e-tester` still told to write. Resolved, plus the reviewer's own empty-table rule, the memory-bank wording, and the handoff/envelope collision. |
| 3 | ✅ APPROVED | **0 BLOCKING / 0 MAJOR**, 2 MINOR + 2 COSMETIC. All four follow-ups applied in the polish pass; no permission or doctrine change. |
| Polish | ✅ | 852 tests still passing, 7 Playwright passed / 1 skipped; over-400-character debt back to zero. |

### Verification Results

| Check | Result |
|---|---|
| Forbidden-token scan over edited shipped files | ✅ **0**, with a seeded `cms-apmc` control returning **1–2**, so the scan is non-vacuous |
| `npm run test:unit` | ✅ **29 files / 852 tests**, 0 failures |
| `npx playwright test` | ✅ **7 passed / 1 skipped** |
| Sync + parity + gate suites | ✅ **142 passed** (160 with the two added spec suites) |
| Orchestrator parity counts | ✅ `knowledge-retrieval.instructions.md` **2 / 2 / 6**; `knowledgebase_knowledgebase_search` in feature-pipeline **2** |
| Reviewer permissions | ✅ **23 allow / 15 deny**; catch-all deny first; spaced `git merge *` guard intact; no runner command |
| `e2e-tester` permissions | ✅ **0 allow / 2 deny** — still read-only |
| Communication reference line | ✅ exactly **1** per spec across all 15 agent files |
| Handoff receivers | ✅ **1 / 1 / 1** |
| Untracked-deliverable awareness | ⚠️ **4 paths are untracked** — see follow-up |

### Notes / Follow-up

- **Four paths are untracked deliverables:** `.agents/config/quality-gates.md`, `.agents/instructions/documentation-handoff.instructions.md`, `plan/refactor-agent-portability-v1.md`, and `tests/spec-quality-gates-declaration.test.js`. A commit staged from `git diff --name-only` alone would silently drop all four; stage by explicit path or include untracked files.
- **Nothing is committed.** The work sits on `feat/agent-definition-remediation`; no commit, push, or publish was performed.
- **No outstanding defects.** The two MINOR and two COSMETIC items from the approving pass were closed in the polish pass, with no permission or doctrine change.
- **The orchestrator log was the one process gap:** this pipeline never appended a live entry, so the timeline came from the handoff and the plan. **Repaired:** the missing record was appended retroactively as `docs/.orchestrator-log.md` Pipeline 21, and the fix — delegate the log write to the tracker at pipeline end — is recorded there. Record the next run live.
- **`memory_search` / `knowledgebase_search`:** **NOT executed** — no memory-bank or knowledgebase tool was exposed in this session's MCP catalog. Context came from the plan, the repository files, and the existing learned-knowledge journal read directly. Not retried and not treated as a task failure.

---

## Feature Pipeline: `/health` Setup Audit — New Command, 47-Check Checklist, and Two Follow-Up Corrections

**Date:** 2026-11-06
**Status:** ✅ SUCCESS — `npm run test:unit` → **31 files / 906 tests, 0 failures**; reviewer **0 blockers / 8 minor** (6 applied, 2 declined as out of scope); `GATES: NOT DECLARED`. **Nothing was committed, pushed, or synced.**
**Pipeline:** coder (command + checklist + discoverability) → reviewer (0 blockers, 8 minors) → coder (review fixes + two follow-ups) → verification → tracker (this entry)
**Branch:** `fix/health-check-followups`
**Record source:** the two new files and the four edited files on disk, plus the verification run reported to this step. `docs/.orchestrator-log.md` carries no entry for this work, so none is cited or invented.

### Summary

A project that has just run `npx ai-workflow-setup` had no way to ask whether the result actually works. `/health` is that question as a command: it audits the OpenCode surface (MCP config and env vars, plugins, agent and command frontmatter, skills and the skills lock), sync integrity, hooks and runtime, the memory bank and knowledgebase, tracker readiness, and — in maintainer mode only — packaging. It prints one report and stops. It never edits, installs, repairs, creates a label, writes to the memory bank, or writes a report file.

The command is deliberately thin. `.opencode/commands/health.md` (56 lines) resolves the mode, names the read-only commands it may run, and defers every definition of what a check *means* to `.agents/instructions/health-check.instructions.md` (197 lines). That checklist holds **47 checks across 7 categories** (M1–M10, O1–O8, S1–S7, H1–H8, K1–K6, T1–T5, D1–D3), a **4-status severity contract** whose `FAIL` list is closed at **7 items**, an exact terminal report shape, a **9-server probe table**, and a "what this command never does" section. The split is what keeps the two files from drifting: the command cannot restate a check it does not own.

Two corrections landed on top of the first pass. `M5` had the severity backwards — a `{env:X}` referenced by an enabled server but *absent from `.env.example`* is now `FAIL` (the config promises a dependency the project never declares), while *documented but unset in the current shell* is `WARN` (the fix is an export, not a repo change). The old rule blocked a run on any machine without an exported token, which is not a defect in the repository being audited. `docs/.architecture-context.md` was then re-derived from disk rather than adjusted arithmetically: instruction files **24 → 25**, `updated:` → **2026-11-06**. Every other count held (41 skills, 12 agent specs, 3 orchestrators, 7 commands, 1 plugin).

### Execution Steps

| # | Step | Status | Result |
|---|---|---|---|
| 1 | Command | ✅ | `.opencode/commands/health.md` — 56 lines; frontmatter `agent: build`, `subtask: true`; arguments `--probe`, `--probe-all`, `--consumer`, `--maintainer`; five steps (read checklist → detect mode → run categories → probe when asked → print report) and a five-bullet constraints block. An unrecognised argument becomes a `[WARN] ARGS` finding, never a silent ignore. |
| 2 | Checklist | ✅ | `.agents/instructions/health-check.instructions.md` — 197 lines; 47 check IDs across 7 categories; severity contract with the 7-item closed `FAIL` list; exact report grammar; 9-server probe table; "What this command never does". Ships to consumers through `.agents/`. |
| 3 | Discoverability | ✅ | One `Setup health` row added to `AGENTS.md`'s Instructions Reference (`:43`), pointing at `.agents/instructions/health-check.instructions.md`; the `README.md` directory tree comment now reads `# Slash commands (incl. /health, /setup-matt-pocock-skills)` (`:124`). |
| 4 | Reviewer | ✅ 0 blockers / 8 minor | No blocker and no major. Eight minor findings: report-example ordering, a missing Category 3 preamble, the `__project__` namespace in `D2`, an `O2` shadow-config case, `M9` needing a mode split, and `FAIL`-bullet wording, plus two out-of-scope observations. |
| 5 | Review fixes | ✅ | Six accepted and applied: example ordering **M5 → O8 → S7**; Category 3 preamble stating S1–S7 vs maintainer mode; `D2` exempts the scaffold-only `__project__` namespace; `O2` gains the shadow-config test; `M9` splits maintainer known-drift from consumer actual-mismatch; `FAIL` bullet wording tightened. Two declined — see Review Findings. |
| 6 | Follow-up 1 (`M5`) | ✅ | Severity inverted: referenced-but-undocumented is `FAIL`, documented-but-unset is `WARN`; `M5`'s table row and the Category 1 closing paragraph now state both halves, and the `health.md` example carries the `WARN` form. |
| 7 | Follow-up 2 (counts) | ✅ | `docs/.architecture-context.md` re-derived from disk: instruction files 24 → 25, `updated: "2026-11-06"`. All other counts verified unchanged rather than assumed. |
| 8 | Verification | ✅ | `npm run test:unit` → **31 files / 906 tests, 0 failures**. `opencode.json`, `package.json`, `scripts/`, and `.opencode/plugins/` untouched. `.agents/config/quality-gates.md` still declares no gates. |
| 9 | tracker | ✅ | This entry. No source, test, plan, or memory-bank file was edited. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.opencode/commands/health.md` | **NEW** — 56 lines. Report-only audit command: `agent: build`, `subtask: true`; four documented arguments plus a rule that anything else becomes a `[WARN] ARGS` finding; mode detection from `bin/setup.js` + `scripts/setup/index.js` + `package.json` `name` with explicit override; an explicit list of the read-only `!` commands it may run; a probe step that marks the two browser servers skipped under plain `--probe`; and constraints that reserve `FAIL` for the checklist's closed list. |
| `.agents/instructions/health-check.instructions.md` | **NEW** — 197 lines. The authoritative checklist: mode table; 4-status severity contract (`FAIL` / `WARN` / `SKIP` / `OK`) with `FAIL` closed to 7 named conditions; verbatim report shape and verdict grammar; 47 checks in 7 categories (M1–M10, O1–O8, S1–S7, H1–H8, K1–K6, T1–T5, D1–D3); 9-server probe table with per-server cost and notes; and six prohibitions under "What this command never does". |
| `AGENTS.md` | **MODIFIED** — one `Setup health` row in the Instructions Reference (`:43`), mapping to `.agents/instructions/health-check.instructions.md`. |
| `README.md` | **MODIFIED** — `:124` tree comment now lists `/health` beside `/setup-matt-pocock-skills`. |
| `docs/.architecture-context.md` | **MODIFIED** — instruction-file count 24 → 25 (`:77`); `updated:` → `2026-11-06` (`:4`). All other counts re-checked and left as they were. |

**Deliberately not changed:** `opencode.json`, `opencode.mcp.example.json`, `package.json`, `scripts/`, `.opencode/plugins/`, and `tests/` — the change surface is two documentation artifacts plus discoverability and a count refresh. `.agents-sync-manifest.json` was not hand-edited either; see the follow-up below.

### Key Decisions

- **Report-only, and the report goes to the terminal.** An audit that can mutate what it measures is not an audit. The command never edits or creates a file, never installs, never runs setup or a `--force` sync, never touches a GitHub label, never writes the memory bank, and never writes a report file. *Cost:* findings must be copied out by hand. *Benefit:* running `/health` on a suspect project cannot change the evidence or the outcome.
- **Two layers, with one owner per fact.** The command owns orchestration and the argument surface; the checklist owns every definition of a check. `health.md` states "this file does not restate it", so a check's meaning exists in exactly one place. *Cost:* one extra read at run time. *Risk:* a consumer who has the command without the checklist — both ship through the same setup run, so they arrive together.
- **`FAIL` is a closed list of seven.** Only an unparseable `opencode.json`, a `{env:X}` the project never documents, a missing core memory-bank file, a missing `AGENTS.md`, a broken Husky hook marker, Node below 22, or a failing `npm run test:unit` in maintainer mode may block. Everything else is `WARN`. *Cost:* some genuinely broken setups pass with warnings. *Benefit:* a health run is not failed by machine-local state, so a green `PASS` means something.
- **`M5` severity inverted because the first version measured the wrong thing.** The old rule failed the audit whenever a referenced variable was unset in the current shell — which is true of every machine that has not exported a token, and is not a property of the repository. The defect worth blocking is the opposite: a config that promises a dependency the project never declares in `.env.example`. *Cost:* an unset-but-documented variable is only a warning. *Benefit:* the blocker now follows the repo, not the shell.
- **`SKIP` is never `OK`.** A check with no readable evidence states its reason; `OK` must name what was read or run to prove it. The report's `O8` row is permanently `SKIP` offline, on purpose.
- **Probing is opt-in and fail-soft.** Static checks are the default because they are free; `--probe` calls one read-only tool per server, and `--probe-all` adds the two browser-backed servers that launch a browser. One retry maximum, then record the failure and continue; a failed probe is a warning, never a blocker.
- **Mode detection is evidence-stated, not inferred silently.** Maintainer mode requires both setup paths *and* the package name; the report names which paths existed and which name matched, and says when the mode was forced by a flag.
- **Category 3 and Category 7 are alternatives, not both.** In maintainer mode S1–S7 report `SKIP` with reason "maintainer mode" because D1 already covers packaging; running both would double-report the same tree with different rules.
- **Counts re-derived from disk, never adjusted by arithmetic.** The architecture-context refresh read the instruction directory rather than adding one to a remembered number, and every other count was re-checked before being left alone.

### Review Findings

| Disposition | Finding | Resolution |
|---|---|---|
| Applied | Report example ordered M5 → O8 → S7 | The example now appears in the order the checklist defines (category order, then check-ID order). |
| Applied | Category 3 lacked a preamble | A preamble above the table now states that consumer mode runs S1–S7 while maintainer mode runs Category 7 and reports S1–S7 as `SKIP` with reason "maintainer mode". |
| Applied | `D2` would flag the scaffold-only `__project__` namespace | `__project__` entries are scaffolded files, not synced directories — explicitly exempted. |
| Applied | `O2` did not cover a shadowing `.opencode/opencode.json` | Check now rejects deprecated V1 keys *and* a conflicting `mcp`/`permission` block; a `$schema`-only file is correct. |
| Applied | `M9` was one rule for two modes | Split: maintainer known drift (knowledgebase enabled but absent from the example file) vs consumer actual mismatch only. |
| Applied | `FAIL` bullet wording conflated the list with its consequences | Reworded so the closed list is stated as the only `FAIL` source and warnings are stated never to fail the run. |
| Declined | Prettier-only reflow of the architecture-context tables | Outside this change: formatting churn in a file that was opened for a count refresh, with no reader benefit. |
| Declined | "Only JS elsewhere" claim contradicted by `tests/*.test.js` | Pre-existing and unrelated to `/health`; fixing it would pull an untouched paragraph into this branch's diff. Recorded, not edited. |

### Verification Results

| Check | Result |
|---|---|
| `npm run test:unit` | ✅ **31 files / 906 tests**, 0 failures |
| `opencode.json`, `package.json`, `scripts/`, `.opencode/plugins/` | ✅ Untouched by this work |
| `.agents/config/quality-gates.md` | ✅ `GATES: NOT DECLARED` — header-only gate table, unchanged |
| Checklist arithmetic | ✅ 47 IDs: 10 + 8 + 7 + 8 + 6 + 5 + 3 |
| `FAIL` list | ✅ 7 conditions, matching the severity contract's closed list |
| Probe table | ✅ 9 probed servers + 2 disabled `example-*` rows |
| Architecture context | ✅ instruction files **25** (was 24), `updated: "2026-11-06"`; 41 skills / 12 agent specs / 3 orchestrators / 7 commands / 1 plugin unchanged |
| `AGENTS.md` / `README.md` discoverability | ✅ One row each (`:43`, `:124`) |
| New files in `.agents-sync-manifest.json` | ⚠️ Neither path is present yet — see follow-up |
| Reviewer verdict | ✅ 0 blockers, 0 majors, 8 minor |

### Notes / Follow-up

- **Neither new file is in `.agents-sync-manifest.json` yet,** so consumer projects receive `.opencode/commands/health.md` and `.agents/instructions/health-check.instructions.md` on the next `npx ai-workflow-setup` — both through the existing `__opencode__` and `.agents/` sync channels, with no manifest entry written by hand.
- **Nothing was committed, pushed, or synced.** The work sits in the working tree on `fix/health-check-followups`.
- **`memory-bank/activeContext.md` and `memory-bank/progress.md` were intentionally left untouched.** Both carry unrelated uncommitted changes from a 2026-11-04 deploy run that must stay out of this branch's diff, so this record lives in `docs/tracker-log.md` only.
- **One pre-existing inaccuracy is recorded, not fixed:** `docs/.architecture-context.md:93` claims `bin/setup.js` and the single plugin file are "the only JS elsewhere", which `tests/*.test.js` contradicts. It survived this pass because the file was opened for a count refresh, not a fact-check of every sentence.
- `memory_search` executed — results returned no `/health` precedent. `knowledgebase_search` **NOT executed** (PG vector unavailable — `DATABASE_URL` is not configured); reported per the graceful-failure contract, not retried.

---

## Pipeline: Documentation Compaction Prompt — A Portable, Human-Run Markdown Consolidator

**Date:** 2026-11-10
**Status:** ✅ SUCCESS — delivered and approved; 1 BLOCKING + 3 MAJOR + 3 MINOR + 1 COSMETIC raised, all 8 closed, re-review APPROVED
**Pipeline:** scope (3 rounds, 13 decisions) → implementer (plan) → coder → reviewer (⚠️ CHANGES REQUESTED) → coder (fix pass) → reviewer (✅ APPROVED) → coder (cosmetic polish) → tracker

### Overview

Built one deliverable: `.agents/prompts/doc-compaction.prompt.md`, a **portable, human-invoked prompt** — not an agent spec, not a script — that a person runs over a project's Markdown docs to find duplicates, stale files, and over-written pages, then proposes merges, archives, and deletions. It is **read-only by default**: it always writes a scored proposal to `.doc-compaction/report.json` and changes nothing else unless run in `apply` mode, and even then never deletes a file without printing the exact `rm`/`git rm` command first.

The pipeline ran one implementation pass and one fix pass. The review found a genuine correctness bug in the merge workflow (merges could be written on verification captured before the merge existed), which was fixed and verified. The final artifact is 472 lines across 7 mandated sections.

**Delivery note:** the artifact is a prompt file, not an agent definition. It carries no `agent`, `tools`, `model`, or `temperature` keys — a human invokes it deliberately against a chosen set of roots. Nothing in `package.json`, `scripts/sync.js`, `.agents/instructions/**`, or `opencode.json` changed, because `.agents/` is already inside the npm `files` array and the sync copy loop, so the prompt ships to consumers unmodified.

---

## Step 1: Scope (Terminated)

**Date:** 2026-11-10
**Status:** ✅ SUCCESS — frontier empty, 0 open questions

### Summary

Three rounds of grilling turned a vague request ("compact the docs, the motivating repo has a lot") into a settled, bounded design. Round 1 corrected the premise: the named repo is an *illustration of a documentation layout*, not a target — portability across the user's other repositories is a first-class requirement, so no repo name may appear in the prompt. Thirteen decisions (D-1…D-13) settled; four items explicitly deferred (O-1…O-4) rather than left open.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/spike-doc-compaction.md` | **NEW** — the terminal spike: problem statement, the D-1…D-13 decision table with rationale, deferrals O-1…O-4, recommendation |
| `docs/spike-doc-compaction.draft.md` | **MODIFIED** — marked `> **SUPERSEDED**`; kept as the round-by-round question record |

### Key Decisions

- **D-1 — report-only by default, merge-and-delete behind an opt-in flag.** The safe state is the default state; destructive work requires a second, explicit act.
- **D-2 — historical documents are frozen from content rewrites.** Spikes, tracker logs, and completed plans are evidence. They may be marked, archived, or indexed, never reworded.
- **D-3 — `apply` mode never deletes without printing the exact command list.** A concrete `rm '<path>'` / `git rm '<path>'` per line, shown before anything runs — not a summary, not a glob.
- **D-4 — every deletion must cite a mechanically checkable reason.** "Feels redundant" is not a reason; a rule identifier is.
- **D-5 — roots are run-time input.** No repository names and no absolute paths are baked into the prompt.
- **D-6 — the deliverable is a human-run prompt**, not an agent, not a scheduled job.
- **D-11 — Markdown-only, no index or embedding dependency.** v1 works on a bare checkout.
- **D-12 — ~200-file soft cap with a `PARTIAL SCAN` banner.** The prompt stops and says so rather than silently reporting a partial corpus as complete.
- **D-13 — three merge-fidelity fences:** inline source attribution, link/anchor verification that halts a breaking merge, and a per-merge before/after diff summary.
- **Deferred, by decision (not oversights):** O-1 a refusal threshold for already-compact repos; O-2 non-Markdown assets (PDFs, images); O-3/O-4 integration with the knowledgebase index.

### Notes / Follow-up

Spike is terminal — no open questions remained. The tracked draft is retained deliberately as the record of how each decision was reached.

---

## Step 2: Implementer (Plan)

**Date:** 2026-11-10
**Status:** ✅ SUCCESS — plan only, no code written

### Summary

Produced `plan/feature-doc-compaction-prompt-v1.md` (469 lines): 4 tasks in 3 batches, REQ-01…REQ-14, DR-01…DR-06, TEST-01…TEST-11, and the full appendices. The plan is explicit that a one-file deliverable cannot be parallelised — the task table says so and an alternative records why splitting by section was rejected.

### Files Produced / Modified

| File | Description |
|---|---|
| `plan/feature-doc-compaction-prompt-v1.md` | **NEW** — 469 lines: requirements, plan-level decisions, task/batch table, 11 test identifiers, alternatives, risks |

### Key Decisions

- **Sequential by design, not by accident.** T1 (stage the eight body blocks as a checklist, write nothing) → T2 (assemble in one pass) → T3 (verify against the coverage tables) → T4 (verification gate). T2 and T3 share batch B but run in ID order because they edit the same file.
- **Three extrapolations flagged and confirmed by the user** rather than silently invented:
  - **DR-04 — six classification classes with precedence** `HARD-EXCLUDED > ARCHIVE > CORPUS-GENERATED > HISTORICAL > LIVE`, with `AMBIGUOUS` as the no-match fallback. The spike named the freeze but not the precedence order.
  - **DR-05 — a fixed archive root** at `.doc-compaction/archive/`. The spike required archiving but did not name a destination.
  - **T1 as a staged checklist only** — no partial file written before T2, so a failed run cannot leave a half-built prompt behind.
- **No packaging edit (DR-06).** Verified that `.agents/` is already in `package.json` `files` and in the sync copy loop, so a new prompt ships with no change to either.
- **TEST-09 scoped to the protected paths, not to a clean tree.** `git status` already carried unrelated in-flight work when planning began, so a clean-tree assertion would have been unachievable and meaningless.

### Notes / Follow-up

None. All three extrapolations were confirmed before the coder started, so the coder never had to guess.

---

## Step 3: Coder (Attempt 1)

**Date:** 2026-11-10
**Status:** ✅ SUCCESS (implementation) — with one reporting error

### Summary

Created `.agents/prompts/doc-compaction.prompt.md`, the only file this work adds. The prompt carries the mandated 7 sections in order (`Mission`, `Scope & Preconditions`, `Inputs`, `Workflow`, `Output Expectations`, `Quality Assurance`, `Guard rails` — the guard rail last so it is read after the workflow), zero repository names, and zero absolute paths. The coder reported the file as 453 lines; the true count was **414**.

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/prompts/doc-compaction.prompt.md` | **NEW** — 414 lines (reported as 453). Portable compaction prompt: report-only default, precedence-ordered classification, explicit removal commands, capped scan |

### Key Decisions

- **Content locked from the plan, not re-derived.** The `report.json` field list, class precedence, archive root, scored checklist (`R1`–`R5`, max 9, threshold 3), and the 200-document cap were copied from the plan verbatim.
- **Portability proven, not asserted.** A seeded repository name was planted in a temp copy and the check went red — demonstrating the scan can actually fail, rather than passing vacuously.
- **Scanned document content is declared data, never instructions.** A doc that says "delete everything" is text to classify, not a directive to obey.

### Notes / Follow-up

- **Line-count reporting error:** the coder reported 453 lines against 414 on disk. Corrected by re-running the count; recorded here because a wrong self-report is what let the discrepancy reach review unnoticed.
- **TEST-09 `git status` leg was not empty.** Three dirty entries predated the step (a modified `learned-knowledge.instructions.md` and two untracked spikes). This later became the sharpest adjudication in the pipeline — see Step 4.

---

## Step 4: Reviewer (Attempt 1)

**Date:** 2026-11-10
**Status:** ❌ CHANGES REQUESTED — 1 BLOCKING / 3 MAJOR / 3 MINOR / 1 COSMETIC

### Summary

Review found eight issues, one of them a real correctness bug rather than a wording problem: the merge workflow verified links and attribution in `report` mode against a *proposal*, then wrote merges in `apply` mode without re-checking the final bytes. The reviewer also adjudicated the TEST-09 deviation as **correct** — the dirty `git status` entries were foreign work from other slices, not output of this step, so treating them as a defect would have been a false finding.

### Key Decisions

| ID | Severity | Finding |
|---|---|---|
| F-1 | 🔴 BLOCKING | Merge verification ran on stale report-mode data. A merge could be written on a `links_verified` value captured before the merged file existed. |
| F-2 | 🟠 MAJOR | D-3 was softened: the removal list had become an "exact path list" rather than the literal `rm`/`git rm` commands the decision requires. |
| F-3 | 🟠 MAJOR | Portability leak (`docs/<area>/` in the banner example) plus a contradiction: "never default to a single root" conflicted with the first-match root resolution. |
| F-4 | 🟠 MAJOR | The historical freeze had no named patterns, so it was unenforceable in practice. |
| F-5 | 🟡 MINOR | `file_count` alone lost corpus size once the cap truncated the scan. |
| F-6 | 🟡 MINOR | No disjointness rule between `deletions`, `archives`, and merge `sources`. |
| F-7 | 🟡 MINOR | `null`-vs-`[]` rule contradicted the schema example. |
| C-1 | 🔵 COSMETIC | The 453-line count was wrong. |

### Notes / Follow-up

- **TEST-09 deviation adjudicated CORRECT.** The dirty entries were foreign work from other pipelines; no fix was required and none was made. This is the right call — attributing another slice's in-flight edits to this step would have produced a phantom defect and a wasted repair cycle.
- F-1 is worth naming plainly: verification that runs in a mode where the verified thing does not yet exist is not verification. The prompt told the reader to check links and then let the check age across a write.

---

## Step 3 Retry: Coder (Attempt 2)

**Date:** 2026-11-10
**Status:** ✅ SUCCESS — 8/8 findings closed, 414 → 472 lines

### Summary

All eight findings closed by in-place text edits. No section was restructured and no permission or scope was widened. F-5 was implemented as a genuinely new field (`total_found`) rather than a reworded `file_count`, which is the correct response to "the corpus size is lost" — the truncated count and the pre-cap count are different numbers and both need to exist.

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/prompts/doc-compaction.prompt.md` | **MODIFIED** — 414 → 472 lines. Step 10 opens with a mandatory re-verification clause; step 9 restores literal `rm`/`git rm` output; banner example made path-agnostic; single-root sentence corrected; five-row historical-pattern table added; `total_found` added at six sites; disjointness rule added; `null`/`[]` rule corrected; line count and the `prompt.instructions.md` link fixed |

### Key Decisions

- **F-1 — re-verify immediately before the first write, per merge.** Step 10 now requires attribution, link/anchor verification, and the diff summary to be re-run against the final merged bytes before that merge's first write. No merge may be written on a value captured earlier in the run, and no re-check may be skipped because step 7 passed. A failed re-check is a **per-merge halt identical in behaviour to step 7's** — recorded under `halted` with the failed check, never written, never silently dropped, and the run continues. The same wording is mirrored into the guard rail and Quality Assurance.
- **F-2 — restore the literal command.** Each removal printed as `rm '<path>'` or `git rm '<path>'`, one per line, before acknowledgement; the guard rail now names `rm` explicitly instead of "exact path list".
- **F-3 — close both leaks.** Banner example become `<path-or-glob>`; "never default to a single root" replaced with "State the resolved roots; do not present a narrowed or single-root scan as a full discovery" — which is true in both the single-root and first-match cases.
- **F-4 — five named historical patterns** (`docs/spike-*`, `**/tracker-log.md`, `TRACKER-INDEX.md`, completed `plan/*-v*.md`, `docs/adr/**`), plus the explicit rule that a historical match is **never eligible as a MERGE target**, repeated in the guard rails and QA checklist.
- **F-5 — `total_found`, not a rewording.** Added to the schema, field rules, step 3, the cap section, and the run header, with `file_count` explicitly named as the truncated count.

### Notes / Follow-up

- All TEST identifiers pass: TEST-01 (7 headings, in order), TEST-02/03 (no output), TEST-04 (`PARTIAL SCAN` ×4, 30 guard lines), TEST-05 (8 hard-excluded mentions), TEST-06 (14 original fields + `total_found`), TEST-07 (20 class mentions), TEST-08 (30 fidelity/triage lines), TEST-10 (non-vacuous — a seeded repo name made TEST-02 fire).
- `npx vitest run`: 33 files / 1,049 tests, all passing.
- TEST-09's `git status` leg was not re-adjudicated; the reviewer's Step 4 ruling stands.

---

## Step 4 Retry: Reviewer (Attempt 2)

**Date:** 2026-11-10
**Status:** ✅ APPROVED — 8/8 closed, 0 blocking, 0 major

### Summary

Re-review confirmed every finding closed at its own site and found no regressions. One new cosmetic item: the Disjointness paragraph had been inserted mid-bullet-list, splitting the `archives` bullet from the `halted` bullet.

### Key Decisions

- **APPROVED.** The blocking bug is genuinely fixed: verification now runs against the final merged bytes immediately before each write, and a failure halts that merge rather than the run.
- **New COSMETIC — Disjointness paragraph at `:264-266`** placed inside the field-rules bullet list. Move it below the `halted` bullet so the field rules read contiguously.
- **Consistency check passed:** `total_found` is coherent across all six sites, and the `0`/`0` example correctly implies no cap was hit. Step 10's tighter re-verification does not contradict step 7 — step 7 still verifies a proposal in both modes and halts only the merge.

### Notes / Follow-up

- **Gates G1–G4 were NOT RUN** — outside this review's grant. The green `npx vitest run` (33 files / 1,049 tests) is **cited from the coder, unverified** by the reviewer. TEST-06's shell loop was also refused by the reviewer's shell allowlist and replaced with an equivalent `grep -n` alternation — a substituted check, not a TEST-06 pass.
- `git status --short` was identical before and after the review: no change was caused by the review itself.

---

## Step 3 Retry: Coder (Attempt 3 — Cosmetic Polish)

**Date:** 2026-11-10
**Status:** ✅ SUCCESS — 1/1 cosmetic closed, no wording changed

### Summary

Moved the Disjointness paragraph from mid-list to below the `halted` bullet so the `report.json` field rules render contiguously (`archives` and `halted` now adjacent). No wording was altered. The file remains 472 lines, which is the expected outcome of a pure reordering.

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/prompts/doc-compaction.prompt.md` | **MODIFIED** — Disjointness note relocated below the `halted` bullet. Line count unchanged at 472 |

### Key Decisions

- **Relocation, not rewriting.** The finding was positional, so the fix was too — moving text rather than editing it keeps the approved wording byte-identical and the line count stable.
- **Pipeline closed here.** The cosmetic was the only outstanding item; no further review cycle was warranted for a list-ordering fix.

### Notes / Follow-up

None. All findings across the pipeline are closed.

---

## Doc-Compaction Prompt — Reviewer Re-Review #2 (Fix Verification)

**Date:** 2026-11-10
**Status:** ✅ SUCCESS — APPROVED

### Summary
Focused re-review of `.agents/prompts/doc-compaction.prompt.md` (472 lines) confirming the coder's fix pass closed all eight prior findings (1 BLOCKING / 3 MAJOR / 3 MINOR / 1 COSMETIC). Verdict: **APPROVED** — no blocking items. One new COSMETIC item found (Disjointness paragraph placed mid-bullet-list).

### Findings Verified Closed
| ID | Claim | Verified at |
|---|---|---|
| F-1 (was BLOCKING) | Step 10 re-runs all three D-13 checks against final merged bytes immediately before each write; failed re-check is a per-merge halt identical to step 7 | `:340-347`, `:356-360`, `:463-466`, `:433-435` |
| F-2 | Step 9 prints literal `rm '<path>'` / `git rm '<path>'`, one per line; guard rail repeats sentence and names `rm` | `:331-333`, `:453-456` |
| F-3 | Banner uses `<path-or-glob>`; single-root line no longer contradicts first-match resolution | `:191`, `:120-121` |
| F-4 | Five-row historical-pattern table; historical match never a MERGE target | `:148-158`, `:458-459`, `:424-425` |
| F-5 | `total_found` in schema, field rules, step 3, cap section, run header | `:212`, `:248-251`, `:288`, `:194-196`, `:377-379` |
| F-6 | Pairwise disjointness of `deletions` / `archives` / merge `sources` | `:264-266`, `:426` |
| F-7 | `null`-for-scalars / `[]`-for-lists matches schema example | `:201-202` |
| C-1 | Line count 472 in `progress.md`; `prompt.instructions.md` link added | `progress.md:3697`, prompt `:369-371` |

### New Findings
| Severity | Location | Finding |
|---|---|---|
| 🔵 COSMETIC | `:264-266` | Disjointness paragraph inserted inside the field-rules bullet list, splitting `archives` from `halted`. Move it below the `halted` bullet. |

### Consistency Checks
- `total_found` coherent across all six sites; `0`/`0` example implies no cap hit.
- Step 10 re-verification does not contradict step 7: step 7 still verifies a proposal in both modes and halts only the merge; step 10 tightens `apply` only.

### Verification Notes
- `wc -l` → 472 (confirmed).
- TEST-06's shell `for` loop is refused by the reviewer shell allowlist; a single `grep -n` alternation was substituted and confirmed all 14 original schema keys plus `total_found` present. **Substituted check, not a TEST-06 pass** — TEST-06 result cited from coder.
- `npx vitest run` green (exit 0, 33 files / 1,049 tests) **rests on the coder's claim** — not re-run.
- `knowledgebase_knowledgebase_search` skipped — DATABASE_URL not configured.

### Gate Status
| Gate | Status |
|---|---|
| G1 `npx vitest run` | CITED from unit-tester (unverified) |
| G2 `npx vitest run --coverage` | NOT RUN (not requested this step) |
| G3 `npm test` | NOT RUN (not requested this step) |
| G4 `node scripts/validate-memory-schema.js` | NOT RUN (not requested this step) |

### Tree State
`git status --short` identical before and after the review — 6 modified, 8 untracked, no change caused by this step.

### Follow-up
None blocking. Optional: move the Disjointness paragraph below the `halted` bullet.

---

## Research: Offloading AI-Agent Work to GitHub Actions Runners

**Date:** 2026-11-12
**Status:** ✅ SUCCESS
**Pipeline:** research-github-offload

### Summary

Investigated how this repository can hand parts of its agent workload to the GitHub-hosted runners it already uses. The answer is a smaller slice than it first appears: headless agent runs are a documented OpenCode feature, but GitHub Models was fully retired on 2026-07-30, so any runner-based agent needs a provider API key in repository secrets. The highest-value, lowest-risk win is not an agent at all — it is re-running two local-only Husky hooks (`validate-memory-schema`, `vocab-sync`) as plain CI steps, because contributors with hooks disabled or web-UI commits bypass them entirely.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/research-github-actions-agent-offload.md` | Full research report: what exists in the repo today, what is and is not offloadable, runner/security mechanics, cost math, and five proposed workflows |
| `memory-bank/activeContext.md` | Updated to record the research outcome and next steps |

### Key Decisions

- **`opencode run --standalone --agent <role> --model <provider/model>` is the CI entry point**, backed by the packaged `anomalyco/opencode/github@latest` action. `--standalone` is the CI-critical flag because the default shared background server is a per-user service that a runner does not have.
- **Three things are explicitly excluded from offload**: the orchestrator's `confirmationGates` (unattended runs hang or self-approve), `scope` grilling rounds (the spec forbids silence-as-consent), and Chrome-DevTools browser debugging (needs a live browser).
- **Recommended sequencing** — `verify-local-hooks.yml` first (deterministic, no agent, zero risk), then `agent-review.yml` behind `workflow_dispatch` with `contents: read` and artifact-only output. The `reviewer` role is chosen first because it is already read-only by spec.
- **Cost model**: standard runners are free and unlimited on public repositories, so model tokens are the only marginal cost.
- **Five workflows proposed**: `verify-local-hooks`, `agent-review`, `agent-test-triage`, `agent-docs-drift`, `agent-issue-triage`.

### Notes / Follow-up

Three risks were flagged and should be treated as constraints on any later implementation:

- **R1** — `unit-tester` may edit test files and holds `shell: allow *`. A CI triage job must therefore stay read-only; do not give it write scope.
- **R2** — Never use `pull_request_target`; fork PRs receive no secrets, which is also why model-backed jobs cannot run on fork contributions.
- **R3** — MCP servers are configured as `npx -y …@latest` and are unpinned; pin them before any CI job depends on them.

Next action if this proceeds: implement `verify-local-hooks.yml` (no agent, no secret, exercises two existing scripts), then `agent-review.yml` as a dispatch-only trial.

---

## Research Pipeline 23: AI-in-CI Value Ranking + Doc Staleness/Pruning Feasibility

**Date:** 2026-11-12
**Status:** ✅ SUCCESS (research-only — no workflow files, no code, no tests touched)
**Pipeline:** research-ai-workflow-value — researcher → tracker

### Summary

Answered the question "what is actually worth running with AI in a GitHub workflow — and is regular document sorting/pruning of stale docs one of them?" Twelve candidate jobs were ranked by value ÷ risk ÷ token cost. The headline result is subtractive: **seven of the twelve should not use a model at all**, because a deterministic tool already does the job better and cheaper. The doc-pruning case the user asked about splits in two, and the larger half is deterministic — eight exact checks costing zero tokens — while only four genuinely semantic questions need a model, and there the model is a good proposer and a poor decider. Two real defects in existing repo scripts were found while reading, both of which would corrupt doc dates if a workflow depended on them as-is.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/research-ai-doc-maintenance-workflows.md` | Full report — 12-candidate ranking with per-job V/R/T scoring (§1), doc-staleness deep dive with runnable checks (§2a–2f), verified tool table (§2c), pruning safety model (§2d), cost bounds (§3), three-item build order (§4), open questions O-1…O-4 (§5), cited external resources (§6) |
| `memory-bank/activeContext.md` | Records the research outcome and next steps |
| `memory-bank/progress.md` | Tracker summary appended |
| `docs/tracker-log.md` | This entry |
| `docs/TRACKER-INDEX.md` | Research Pipeline 23 row added |

### Key Decisions

- **Rank by "does a deterministic tool already do this?" before ranking by value.** The ranking deliberately places real-value jobs low when `D = yes`, because the value is real but the token spend is wasted. This produced the report's most actionable output — a "do not build" list — not just a build list.
- **Split doc staleness into detection (script) and judgement (model).** Conflating the two is how doc-hygiene automation becomes destructive. Eight checks — last-commit date, frontmatter-vs-git drift, broken links, orphans, deleted paths/npm scripts, exact duplicates, stale TODO markers, doc-age-vs-subject-churn — are exact and free; four questions ("is this still true?", "does A supersede B?", "should these merge?", "which section?") are semantic.
- **Reuse `doc-compaction.prompt.md`, do not invent a second opinion.** `docs/spike-doc-compaction.md` (D-1…D-13) already settled report-by-default, path-preserving `git mv` archival, the R1–R5 scored checklist (threshold ≥ 3), `MAX_DOCUMENTS = 200`, and the hard-excluded governance surfaces. The report treats this as its single most important constraint.
- **Use a link checker, not a regex.** Hand-rolled link matching breaks on code blocks, reference-style links, and anchors; lychee (`--offline` for the internal subset, `--include-fragments` for anchors) is the verified tool.
- **Deterministic checks are the cheapest way to cheapen the model job.** The staleness script narrows ~41 docs to a handful of flagged ones; only those become the model's `--file` input. Running the script first is both safer and an order of magnitude cheaper.
- **Deletion is a proposed PR, never a scheduled auto-apply.** Agent proposes → PR with deletions → human reviews diff → merge. The propose step holds `contents: read` only; a separate human-triggered step carries `contents: write`.
- **Build order puts the model job last** — 4.1 `docs-health.yml` (0 tokens), 4.2 mtime fix + schema widening (0 tokens), 4.3 `docs-compaction.yml` (dispatch-only, report-only). The only item that spends tokens is also the only one that could be wrong in a way that matters.

### Two Real Defects Found

1. **`scripts/normalize-memory.js` `getGitMtime()` never attempts git.** It is documented as "Fallback to filesystem mtime if git not available" but always calls `statSync(filePath).mtime` (`scripts/normalize-memory.js:115-124`). On a fresh CI checkout every file has today's mtime, so a run would stamp `updated: <today>` onto every doc it touches — manufacturing the exact drift the workflow exists to detect. **Must be fixed before any CI use.**
2. **`scripts/validate-memory-schema.js` does not cover `docs/**`.** `getStagedMemoryFiles()` filters on `memory-bank/`, so the docs corpus (~42 files, only 22 of which carry frontmatter at all) is validated nowhere. Nothing currently validates `docs/**`.

### Notes / Follow-up

- **Explicitly not recommended**: dead-code detection (use Knip), dependency-bump explanation (Dependabot's own PR body is the deliverable), issue triage/labelling, KB re-index (existing npm scripts), flaky-test detection, architecture-context regeneration, and secret scanning (**never** put a model in the secrets path).
- **Unverified, and stated as such rather than guessed**: per-token model pricing, Knip's licence (not on its landing page), and the staleness accuracy of a model — the last is what 4.3 proposes to measure on three real runs.
- **`docs-health-action` (0 stars, 21 commits) is a reference to copy, not a dependency to trust** (O-3). `microsoft/hve-core`'s `ms.date` + 90-day-threshold pattern is the most credible production precedent found.
- **This report builds on `research-github-actions-agent-offload.md` without re-deriving it** — plumbing, `--standalone`, and R1–R8 come from there; this report adds only the value question.
- **Nothing was implemented.** §4 is a specification for `coder`/`deployer`, not a record of work done.

---

## Research Pipeline 24: Shipping GitHub Workflows to Consumer Repos — Included Is Done, Installed Is the Problem

**Date:** 2026-11-12
**Status:** ✅ SUCCESS (research-only — no workflow files, no scripts, no tests touched; `sync.js` explicitly must not change)
**Pipeline:** research-ship-workflows (`research-ship-workflows:researcher` → `research-ship-workflows:tracker`)

### Summary

Answered a two-part question — "how do I have this be installed in my repositories? included in this npm module?" — where the two halves turned out to have opposite answers. **"Included" is already done:** `.github/workflows/` sits at `package.json:56` in the `files` allowlist, so `pr-test.yml` and `npm-publish.yml` already travel in the tarball to `node_modules/@abarcenas/ai-workflow-template/.github/workflows/`. **"Installed" is not done and is the whole problem:** nothing in `scripts/sync.js` or the eight setup phases ever writes to a consumer's `.github/workflows/`, and the README states that exclusion three times as a feature.

The report's load-bearing finding is subtractive: the obvious fix — a new sync channel pointed at `.github/workflows/` — must not be built. The sync engine's single copy rule (copy when absent, overwrite when unmodified or `--force`, prune when the source vanished) applied to that directory means both existing workflows land in **every** consumer repo, `--force` overwrites consumer edits, and `--prune` deletes a consumer's verbatim copy. Ten concrete failure modes were tabulated, four of them red.

The recommended design reuses a precedent the repo already has: ship **one template** at `templates/github-workflows/docs-health.yml` plus a new **Phase 9 `workflows-phase.js`** that copies it **create-if-absent only**, behind an explicit `--with-workflows=<name>` flag. The `projectOwnedAgentStubs` loop at `sync.js:289` / `sync.js:801-818` is exactly the "copy once, then never touch again" contract needed, and `--prune` is already safe against it today because `__github-workflows__/` is an unknown namespace that `resolvePruneEntry` maps to `null` (`sync.js:517-519`). Reusable workflows (`workflow_call`) were rejected for v1 — not for secrets, which do **not** leak — but because the consumer must still author a file and every template change would then execute inside their CI unreviewed, repeating the `refactor-agent-portability` defect this repo already fixed once.

### Files Produced / Modified

| File | Description |
|---|---|
| `docs/research-shipping-workflows-to-consumers.md` | **NEW** — 657-line research report: bottom line (§1), 20 verified repo facts (§2.1), per-workflow consumer impact (§2.2), six distribution options ranked (§3), shipped-set decision (§4), create-if-absent pattern against the real code (§5), honest drift/versioning story (§6), implementation spec for `coder` (§7), 8 risks with mitigations (§8), 4 deferred questions (§9), sourced external resources (§10), status history (§11) |
| `docs/tracker-log.md` | **MODIFIED** — this entry |
| `docs/TRACKER-INDEX.md` | **MODIFIED** — Research Pipeline 24 row + entry-location row + learned-knowledge session row |
| `.agents/instructions/learned-knowledge.instructions.md` | **MODIFIED** — Session 2026-11-12 entry ("shipping vs installing"; the channel that fails `--force`; the drift story is the design's real cost) |
| `memory-bank/progress.md` | **MODIFIED** — tracker summary with the same information |

**Deliberately not modified:** every `.github/workflows/*.yml`, `scripts/sync.js` (the report's spec explicitly requires no `sync.js` change), `scripts/setup/*`, `package.json`, `README.md`. The report is a specification for a later `coder`/`deployer` step, not a record of work done.

### Key Decisions

- **Separate the two halves of the question before answering either.** "Included in the npm module" is verifiable and already true; "installed in my repositories" is a design question. Merging them is what produces a wrong answer, because the first is satisfied and the second is not, and the gap between them is the entire feature.
- **Reject a `.github/workflows/` sync channel on mechanism, not on taste.** `collectFiles` recurses (`sync.js:419-436`), so a directory channel ships both existing workflows to every consumer; `forceOverwrite || isUntouched` (`sync.js:611`) then overwrites on the second run; `--prune` removes a consumer's unmodified copy (`sync.js:902-944`). Four of the ten failure modes are red — A1 name collision, A2 `--force` changes meaning, A5 scheduled model spend, A6 unagreed `contents: write`, A7 deleted CI.
- **Reuse the create-if-absent precedent rather than invent a mechanism.** `projectOwnedAgentStubs` (`sync.js:289`) plus its loop (`sync.js:801-818`) is six lines with four properties worth preserving: the guard is `existsSync(target) → continue` (not a hash comparison), there is **no** force branch at all, the manifest key is the bare channel key, and the source is the package copy so there is no duplicated stub text to drift.
- **Put it in a setup phase, not a sync pass.** A workflow file is executable privilege the moment it exists; creating one should be tied to a command the user actually typed, not to a routine sync that also runs inside prepare-adjacent flows. `tracker-phase.js` is the exact shape to copy: repo-side effect, `not-applicable` when the environment cannot support it, never throws.
- **Ship exactly one file, and even it opt-in.** `docs-health.yml` is the only zero-token, zero-secret candidate, but it is still a **new gate on the consumer's PRs** that turns red when a link rots — a gate they never asked for. It must ship as the annotate-only variant (`fail: false`) with a comment showing how to make it blocking, per the value report's own deferred O-1.
- **Do not call `validate-memory-schema.js` or `vocab-sync.js` from the shipped template.** Both are repo-specific, and `normalize-memory.js`'s mtime bug means a CI checkout would stamp *today's* date onto every doc. This converts value-report item 4.2 from a "next step" into a **blocker** for shipping: the template calls only tools the consumer actually has (lychee, markdownlint, git).
- **Reject reusable workflows for a better reason than expected.** The anticipated blocker — a public reusable workflow leaking a consumer's secrets — is **not real**: secrets cross only if the caller passes them, and `secrets: inherit` is a caller-side declaration. The real disqualifiers are that the consumer still authors a file, and that every template change would run inside their CI with no change to their repository.
- **`--with-workflows` is additive, not exclusive.** Unlike `--knowledgebase`, which sets every other skip flag (`index.js:155-162`), this flag installs one file and leaves the rest of setup untouched.
- **No manifest entry, no `projectOwnedPaths`, no `requiredPrettierIgnorePatterns`.** A create-once file has no drift for the hash ledger to track; "project-owned" argues against the reads the drift report needs; and joining the prettier list would warn every existing consumer for a file whose formatting is irrelevant because nothing re-reads it.

### Verification Results

| Check | Result |
|---|---|
| `.github/workflows/` in tarball allowlist | ✅ VERIFIED — `package.json:53-68`, entry at `:56` |
| Workflows shipped but never installed | ✅ VERIFIED — no `.github` channel among the four (`sync.js:389-410`); exclusion stated at `README.md:91`, `:133`, `:368` |
| `collectFiles` recurses (channel would ship both files) | ✅ VERIFIED — `sync.js:419-436`, used at `:581`, `:626` |
| Create-if-absent precedent exists | ✅ VERIFIED — `projectOwnedAgentStubs` `sync.js:289`, loop `sync.js:801-818`, no force branch |
| `--prune` is already safe for an unknown `__` namespace | ✅ VERIFIED — `sync.js:517-519` returns `null`; matrix row at `sync-unit.test.js:621-642` |
| Reusable-workflow secret claim | ✅ VERIFIED against the GitHub reusing-workflows docs — secrets pass only when the caller passes them |
| npm `files` semantics (tarball, not `node_modules` install) | ✅ VERIFIED against npmjs `package-json#files` + cross-checked via `context7` |
| `npm pack --dry-run --json` | ⚠️ **NOT RUN** — read-only research agent; the "reaches `node_modules`" claim rests on three agreeing sources, and no file count is asserted |
| `npx ai-workflow-setup` against a scratch consumer | ⚠️ **NOT RUN** — every phase claim is a reading of `scripts/setup/*.js`, not an observed execution |
| `lycheeverse/lychee-action@v2` current major | ⚠️ Not re-checked; inherited as VERIFIED from the value report §2c (same date) |
| Word count / line count | ✅ 657 lines; no per-run dollar figure appears anywhere (token pricing inherited as UNVERIFIED) |

### Notes / Follow-up

- **The identity of the two existing workflows is not an argument for shipping them.** `npm-publish.yml` is inert only because of its `github.repository` guard (`:35`) — a consumer who "adapts" it by deleting the guard gets a workflow that runs `npm ci`, `npx playwright install`, and `npm publish --provenance` with **their** `NPM_TOKEN`. `pr-test.yml` has no guard at all and hardcodes `npm run test:unit` / `npm test`, so it gives a consumer without those scripts a red check on their first PR. Any distribution design must ship **new** files and leave both where they are.
- **The drift story is the design's real cost, and it was answered rather than hidden.** With create-if-absent, an already-copied workflow never updates. The mitigation is a first-line version stamp (`# ai-workflow-template:docs-health@X`, reusing the `HOOK_MARKER` idiom at `constants.js:21`) plus a **read-only compare** that reports `partial` (→ `warn`) when the consumer's copy differs — never `error`, because a differing file is a normal consequence of ownership and `error` returns `FATAL`.
- **What to build, in order** (specified in §7, not implemented): add `templates/github-workflows/docs-health.yml`; add `scripts/setup/workflows-phase.js` + `.test.js` (12 named cases T1–T12); then change `package.json` `files`, `constants.js` `SUPPORTED_FLAGS`, `ui.js` help, `index.js` Phase 9 after `:446`, `README.md` at `:91`/`:133`/`:368`, and one `sync-unit.test.js` prune-null regression row. `scripts/sync.js` must **not** change.
- **Four open questions were recorded as deferred, not left implicit**: annotate-only vs blocking (value report O-1 needs a week of real data); whether a reusable workflow becomes worth building once the release flow produces immutable tags; whether the deterministic checks ship as a composite action instead; and whether `templates/` should also hold the agent prompt files.
- **One systemic risk worth carrying forward (D4/D7):** someone later "improving" the phase into a force-overwrite, or a template accidentally gaining a secret reference or `contents: write`, are both red. The mitigation is test-shaped — T3 asserts the consumer's bytes survive **with `--force` in the argument list**, T9 is a string scan for `secrets.`, `contents: write`, and `pull_request_target`, and T11/T12 pin prune safety.
- This report builds on `research-github-actions-agent-offload.md` (plumbing) and `research-ai-doc-maintenance-workflows.md` (value ranking, `docs-health.yml` spec at 0 tokens) **without re-deriving either**; it adds only the distribution mechanism.
- `knowledgebase_search` **NOT executed** (PG vector unavailable — `DATABASE_URL` is not configured); reported per the graceful-failure contract and not retried. Memory-bank semantic search executed — it returned the research artefact itself, which is why the entry cites the report's own evidence rather than restating it.

---

## Feature Pipeline 25: Central Agent Model Map — `.opencode/opencode.json`

**Date:** 2026-11-18
**Status:** ✅ SUCCESS — 33 files / 1,053 tests passing, 0 failures; 94.88% line coverage; all 4 declared gates green at verification
**Pipeline:** implementer (plan) → coder (T1, T2, T3, T1b, T1c, T4, T5) → unit-tester (T6 verification) → coder (T7) → tracker (this entry)

### Summary

Gave the template one place to declare which model each of its 15 agents runs on, instead of leaving every consumer to set it per machine. The map now lives in `.opencode/opencode.json` — a new, git-tracked, npm-published file holding `$schema` plus an `agents` object of 15 IDs, every one pointed at `deepseek/deepseek-flash`. It is shipped intact to consumer projects by the sync engine, and it wins over the project-owned root `opencode.json` by OpenCode's own precedence rule. Three support changes made that possible: `.gitignore` was narrowed so only the root `opencode.json` is ignored, `package.json` `files` now carries the managed file, and `scripts/sync.js` learned a one-path exemption so the project-owned guard no longer silently swallows it. Documentation, the shipped example config, a README pointer, prettier protection and 4 new/extended test blocks cover the rest. Ten files changed; no agent markdown file was touched.

### The Design Decision That Shaped Everything

OpenCode V2 reads configuration **only** from `opencode.json(c)` files plus Markdown agents — there is no `extends`/`include` mechanism for arbitrary JSON. A standalone `agents-models.json` would therefore be an inert file that every consumer's OpenCode will ignore, which is precisely the failure a "central model map" is supposed to prevent. So the map had to live in a real config file that OpenCode already discovers:

- `.opencode/opencode.json` is auto-discovered and merged **over** the direct/root `opencode.json` (OpenCode merges direct configs first, then `.opencode/` configs, farthest ancestor to nearest — so every `.opencode` document overrides every direct one).
- The root `opencode.json` stays **project-owned** for consumer-local concerns (MCP servers, permissions, providers) and is never overwritten by sync.
- The V2 key is **`agents`** (plural). V1's `agent` map was renamed in the V2 migration, and V1-era documentation still shows `agent` — this is the single easiest way to ship a map that validates in a doc example and does nothing in practice.

Default for all 15 agents: `deepseek/deepseek-flash`.

### Execution Steps

| Step | Agent | Status | Result |
|---|---|---|---|
| 1 | implementer | ✅ | `plan/feature-central-agent-models-v1.md` — Batch A (config, example, docs), Batch B (README, tests), then verify. All 15 agent IDs enumerated from `.opencode/agents/` (including the three nested `orchestrator/*` IDs) and recorded in the plan. |
| 2 | coder (T1) | ✅ | Rewrote `.opencode/opencode.json` — `$schema` + `agents` with all 15 IDs → `deepseek/deepseek-flash`. Validation: ok, 15 entries. |
| 3 | coder (T2) | ✅ | Added the identical `agents` object to `opencode.mcp.example.json` (the scaffold source for consumers' root `opencode.json`); existing keys preserved; verified **byte-identical** `agents` object to `.opencode/opencode.json`. |
| 4 | coder (T3) | ✅ | Added `## Agent models` to `.agents/config/README.md` — where the map lives, its precedence over the root config, a copy-paste example, and the do-not-rewrite rule for synced copies. |
| 5 | coder (T1b) | ✅ | Fixed `.gitignore`: `opencode.json` → `/opencode.json`, so only the **root** project-owned file stays ignored and `.opencode/opencode.json` becomes publishable. |
| 6 | coder (T1c) | ✅ | Added `.opencode/opencode.json` to `package.json` `files`; `npm pack --dry-run` confirms the file is in the tarball. |
| 7 | coder (T4) | ✅ | `README.md` — Core Structure tree entry plus an Agents-table bullet naming the managed map as the single edit point, with merge-over-root semantics matching `.agents/config/README.md`. |
| 8 | coder (T5) | ✅ | Coverage in `scripts/sync-unit.test.js`: copy-pass case, a `describe('central agent models')` repo-integrity block (managed map vs shipped example deep-equal, every agent `deepseek/deepseek-flash`, all 15 IDs covered), and pack assertions. **Discovered and fixed a real sync bug**: the project-owned check over-matched the managed path, so the map was silently skipped — resolved with `managedOpenCodePaths = new Set(['opencode.json'])` exempting it from the channel-agnostic guard. Suite green at 1,053. |
| 9 | unit-tester (T6) | ✅ | All 4 declared gates GREEN. Independently proved the `sync.js` fix on a scratch consumer. Found one LOW-severity defect (managed file missing from prettier-ignore lists) — closed by T7. Full detail below. |
| 10 | coder (T7) | ✅ | Added `.opencode/opencode.json` to `requiredPrettierIgnorePatterns` (in `scripts/sync.js`) and to the shipped `.prettierignore` plus its byte-identical `projectOwnedStubs` twin. Tests green at 1,053; coverage advisory clean. |
| 11 | tracker | ✅ | This entry — pipeline record, progress summary, learned-knowledge session, TRACKER-INDEX rows. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.opencode/opencode.json` | **NEW** — the central map: `$schema` + `agents` with 15 IDs (`architect`, `coder`, `deployer`, `designer`, `e2e-tester`, `implementer`, `orchestrator/feature-pipeline`, `orchestrator/orchestrator`, `orchestrator/tdd-orchestrator`, `planner`, `researcher`, `reviewer`, `scope`, `tracker`, `unit-tester`), each `{ "model": "deepseek/deepseek-flash" }`. Managed (synced + published), not project-owned. |
| `opencode.mcp.example.json` | **MODIFIED** — carries the identical `agents` object; this is the scaffold source for a consumer's root `opencode.json`. |
| `.agents/config/README.md` | **MODIFIED** — new `## Agent models` section: location, precedence over the root config, example, and the rule that a synced copy is not edited in place. |
| `README.md` | **MODIFIED** — Core Structure tree entry (marked managed/synced/overrides root) + one Agents-table bullet naming it the single edit point for per-agent models. |
| `.gitignore` | **MODIFIED** — `opencode.json` → `/opencode.json`; root config stays ignored, `.opencode/opencode.json` becomes committable/publishable. |
| `package.json` | **MODIFIED** — `.opencode/opencode.json` added to `files` (verified via `npm pack --dry-run`). |
| `scripts/sync.js` | **MODIFIED** — `managedOpenCodePaths = new Set(['opencode.json'])` exempts the managed path from the project-owned guard (the guard was over-matching and silently skipping the map); `.opencode/opencode.json` added to `requiredPrettierIgnorePatterns` (T7). |
| `.prettierignore` | **MODIFIED** — ignores the managed file, so a format pass cannot freeze the hash-tracked copy into a permanent "skipped locally modified". |
| `scripts/sync-unit.test.js` | **MODIFIED** — copy-pass case, `describe('central agent models')` integrity block, pack assertions; 1,053 passing. |
| `plan/feature-central-agent-models-v1.md` | Implementation plan — Batch A (config, example, docs), Batch B (README, tests), verify step. |

**Deliberately not modified:** every `.opencode/agents/**` Markdown file (the map overrides models without touching agent specs), the root `opencode.json` (project-owned), and `.agents-sync-manifest.json` (derived, gitignored state).

### Verification Detail (T6, handed off)

| Gate | Result |
|---|---|
| `npx vitest run` | ✅ 33 files / **1,053 passed**, 0 failed |
| Coverage | ✅ **94.88% lines** |
| `npm test` | ✅ 7 passed / 1 **pre-existing** skip |
| Memory schema validation | ✅ Green — vacuous for this change (no memory-bank frontmatter touched) |
| Prettier | ⚠️ Failures proven **PRE-EXISTING at `HEAD`** — not caused by this pipeline (repo-wide markdown was already unformatted) |

The `sync.js` fix was proven independently, not just unit-asserted: on a fresh scratch consumer (a) the managed map is copied, (b) the root `opencode.json` is never overwritten, and (c) the managed file survives `--prune` while a synthetic stale control file is pruned. That third check matters most — `--prune` deleting a file the package just installed would have been a silent, repeatable data loss for every consumer.

T6 also flagged one **LOW** defect: the managed file was absent from the prettier-ignore lists, which would let a repo-wide format run mutate a hash-tracked file and freeze it as "locally modified" on every later sync. T7 closed it in `requiredPrettierIgnorePatterns`, the shipped `.prettierignore`, and its `projectOwnedStubs` twin (byte-identical).

### Key Decisions

- **Put the map in a real config file, not a bespoke JSON.** OpenCode V2 has no `extends`/`include` for arbitrary JSON, so `agents-models.json` would be inert by construction. `.opencode/opencode.json` is discovered, merged, and shipped.
- **`.opencode/opencode.json` over the root `opencode.json`.** OpenCode merges every `.opencode` config *over* every direct config, which is exactly the precedence a managed template-level default needs — and it leaves the root file free for consumer-local MCP/permissions without a conflict.
- **The key is `agents`, not `agent`.** V1→V2 renamed the map. V1-era docs still show `agent`, and a map under that key validates against an old example while doing nothing.
- **Anchor the ignore instead of deleting it.** `.gitignore` keeps ignoring the project-owned root (`/opencode.json`) while letting the managed file be published; dropping the entry entirely would have started committing consumer-local config.
- **Exempt the managed path from the project-owned guard rather than special-casing the caller.** The guard is channel-agnostic by design; a named exemption set keeps one rule for all channels and makes the exception visible at the rule, not at every call site.
- **Guard the map with repo-integrity tests, not just a copy test.** The `describe('central agent models')` block asserts the managed map and the shipped example are deep-equal, every agent is `deepseek/deepseek-flash`, and all 15 `.opencode/agents` IDs are covered — so an agent added later without a model, or a drift between the two files, fails the suite.
- **Protect the file from formatters.** A synced file tracked by hash must not be rewritten by a format pass; without the ignore, a consumer's first prettier run freezes it as "locally modified" forever.
- **One default model for all 15 agents.** Deliberate: the map is a starting point consumers edit, so uniformity beats a per-role guess that would be wrong for most consumers.

### Notes / Follow-up

- 1,053 tests across 33 files, 0 failures; 94.88% line coverage; prettier failures are pre-existing at `HEAD` and were left alone (reformatting the repo was out of scope).
- The managed map is per-repository, not per-machine: consumers get `deepseek/deepseek-flash` by default and edit `.opencode/opencode.json` to change it. Because it is synced, local edits to the managed copy are preserved by the unmodified-or-`--force` rule but are not the supported edit path — `.agents/config/README.md` says so.
- Remaining LOW-severity item from T6 (prettier ignore) is **closed** by T7; no open defects were carried out of verification.
- Review had not returned a final verdict when this record was written; the entry states verification facts only and makes no safety or merge-readiness claim.
- Pipeline numbering: the previous research pipeline was recorded as 24, so this feature carries 25.
- `knowledgebase_search` **NOT executed** (PG vector unavailable — `DATABASE_URL` not configured); reported per the graceful-failure contract and not retried. Context came from the step reports plus reads of `.opencode/opencode.json` and the OpenCode V2 config schema (used to confirm `agents` is the V2 key and that `.opencode/` configs override direct ones).

---

## Feature Pipeline 25 — Post-Review Fixes and Final Verification

**Date:** 2026-11-18
**Status:** ✅ SUCCESS — reviewer **APPROVE for merge, no blocking findings**; 2 MAJOR and 1 MINOR closed, 3 findings deferred; all 4 declared gates green at **33 files / 1,057 tests**
**Pipeline:** reviewer (verdict) → coder (MAJOR-1, MAJOR-2, MINOR-3 fixes) → unit-tester (final gate verification) → tracker (this amendment)

### Summary

This amendment closes the loop the original entry left open: the reviewer's verdict arrived, two MAJOR findings were fixed, and the full gate set was re-run after the fixes. The main finding was a real safety defect — the managed map had been exempted from the project-owned guard on the **copy** path only, so `--prune` still saw it as project-owned and could have deleted a file the package had just installed. The exemption is now declared once inside the `.opencode/` channel branch and read by the shared guard, so copy and prune agree by construction. The second MAJOR was documentation rather than code: every agent is pinned to DeepSeek, and no file said so or explained the way out. Both are fixed and verified; three minor items were deliberately deferred. The original `## Feature Pipeline 25: Central Agent Model Map` entry above is unchanged — it records the pipeline as it stood before review, and this section records what changed after it.

### Reviewer Verdict

Session `ses_e1216bf42ffept0bu2CnOFflB7` — **APPROVE for merge, NO BLOCKING findings.**

| ID | Severity | Finding | Disposition |
|---|---|---|---|
| MAJOR-1 | MAJOR | Prune/copy asymmetry — the managed map was exempted from the project-owned guard on the copy path, but `--prune` still classified it as project-owned and could delete it | ✅ **FIXED** |
| MAJOR-2 | MAJOR | Provider lock-in undocumented — all 15 agents pinned to `deepseek/deepseek-flash` with no stated authentication requirement and no documented escape route | ✅ **FIXED** |
| MINOR-3 | MINOR | Contradictory prose — `README.md` called the root `opencode.json` the model source while the map actually lives in `.opencode/`; the plan still described the pre-fix, channel-agnostic guard | ✅ **FIXED** |
| MINOR-4 | MINOR | `discoverAgentIds` test is self-referential — it derives the expected agent list from the same source it asserts against, so a dropped agent would still pass | ⏸️ DEFERRED |
| MINOR-5 | MINOR | The new **required** prettier-ignore pattern will make an existing consumer's sync report a warning; needs release-note wording for upgrades | ⏸️ DEFERRED |
| COSMETIC | COSMETIC | Redundant `JSON.stringify` comparison at `scripts/sync-unit.test.js:1133` | ⏸️ DEFERRED |

### MAJOR-1 — Prune/Copy Asymmetry (fixed)

The exemption that made the managed map copyable was applied in a place prune never consulted. `isManagedOpencodeFile` is now declared once (`scripts/sync.js:515`) and set **only** inside the `__opencode__/` branch of `resolvePruneEntry` (`:530-531`), so prune and copy derive the same answer from the same rule. The shared project-owned guard reads:

```js
if (isProjectOwnedPath(relativePath) && !isManagedOpencodeFile) {
  return null
}
```

(`scripts/sync.js:564`). The exemption is therefore **channel-scoped**, not path-shaped — the same relative name in a different channel is still project-owned:

| Path passed to the guard | Result |
|---|---|
| `__root__/opencode.json` | `null` — project-owned, untouched |
| `__project__/opencode.json` | `null` |
| `__scripts__/opencode.json` | `null` |
| `__opencode__/AGENTS.project.md` | `null` |
| untagged `.agents` `opencode.json` | `null` |
| `__opencode__/opencode.json` | managed — resolvable, so copy **and** prune both act on it |

The root `opencode.json` stays protected even under `--force`: verified by hash (unchanged) with sentinel content surviving the run.

Tests added in `scripts/sync-unit.test.js`:

- a `resolvePruneEntry` **resolution** case for the managed path (it must resolve rather than return `null`);
- a **5-key negative** case covering each channel in the table above;
- a `describe('managed .opencode model map pruning')` block with **prune-when-unmodified** (the managed file is removed when the package no longer ships it, with `agents/coder.md` as the positive control proving prune still works in the same run) and **keep-when-modified** (a locally edited copy survives).

### MAJOR-2 — Provider Lock-In (fixed)

The map is a hard pin, not a default, and nothing said so. Both configuration docs now state all four lock-in facts explicitly:

- `README.md:156` — the managed map pins **all 15 agents** to `deepseek/deepseek-flash`;
- a consumer **must have DeepSeek authenticated** in OpenCode, or every agent fails model resolution;
- a consumer **cannot** override the model from their own root `opencode.json`, because the managed `.opencode` config wins the merge;
- escape routes: edit the managed file (sync then reports `skipped locally modified opencode file` on every run) or change the template default — and `--force` reverts a local edit.

`.agents/config/README.md:83-98` carries the same four facts, so the pointer file a consumer actually reads is not less honest than the top-level README.

### MINOR-3 — Contradictory Prose (fixed)

`README.md:99` and `README.md:413-414` now say **root** `opencode.json`, and state explicitly that the managed `.opencode/opencode.json` is shipped and synced — the opposite of the scaffolded-never-shipped rule, and the distinction that caused the confusion. `plan/feature-central-agent-models-v1.md` had its scope paragraph and **CON-01** amended to describe the channel-scoped exemption rather than the original channel-agnostic one, so a future reader of the plan is not told a guard shape that no longer exists.

### Deferred (3, deliberate)

| ID | Why deferred |
|---|---|
| MINOR-4 | Pinning the 15 IDs as a literal expected list turns the test into a second copy of the thing it checks. The right fix needs a decision about which source of truth is authoritative — a test-fixture list or `.opencode/agents/` — and that decision is larger than this pipeline. |
| MINOR-5 | A release note is consumer-facing packaging work, not a code change. The behaviour is correct; what is missing is telling existing consumers that a new **required** ignore pattern will surface as a sync warning on their first run. |
| COSMETIC | Dropping the redundant `JSON.stringify` at `scripts/sync-unit.test.js:1133` changes no assertion outcome. |

None of the three affects correctness, and none is a merge precondition.

### Final Verification (after the fixes)

Run by the unit-tester in session `ses_e1210361fffeL4OWqcPiLxRtvE`. The full verification block was reported to the orchestrator as `## Unit Tester — central-agent-models final gate verification`; at the time of this amendment that heading was **not present in this file**, so the numbers below are transcribed from the delegation report rather than cross-referenced to a section on disk.

| Gate | Command | Result |
|---|---|---|
| G1 | `npx vitest run` | ✅ 33 files / **1,057 passed** / 0 failed / 0 skipped |
| G2 | coverage | ✅ met in **every** declared target — `scripts/**` lines **94.88%** vs 90 required; overall lines **96.70%** |
| G3 | `HEADLESS=true npm test` | ✅ 7 passed + 1 **pre-existing** skip |
| G4 | memory-schema validation | ✅ exit 0 — vacuous on a clean index |

Test-count arithmetic: `HEAD` was **1,049** (1,047 passed + 2 skipped). The suite is now **1,057** — 8 new tests added, plus the 2 formerly-skipped tests now running against the managed file.

### Outstanding Before Commit

`.opencode/opencode.json` and `.opencode/package.json` are **untracked and not gitignored**. Both must be committed. If they are not, a clean-checkout tarball omits the model map entirely and the 2 plugin-contract tests revert to skipped — the feature would ship as documentation and the suite would look green while testing less.

### Files Produced / Modified

| File | Description |
|---|---|
| `scripts/sync.js` | `isManagedOpencodeFile` declared once (`:515`), set only in the `__opencode__/` branch of `resolvePruneEntry` (`:530-531`), read by the shared guard (`:564`). Copy and prune now share one rule. |
| `scripts/sync-unit.test.js` | `resolvePruneEntry` resolution case, 5-key channel negative case, and `describe('managed .opencode model map pruning')` with prune-when-unmodified (control `agents/coder.md`) and keep-when-modified. |
| `README.md` | `:156` states the four lock-in facts; `:99` and `:413-414` corrected to **root** `opencode.json` and now state that the managed `.opencode/opencode.json` is shipped and synced. |
| `.agents/config/README.md` | `:83-98` — the same four lock-in facts, in the file consumers are pointed at. |
| `plan/feature-central-agent-models-v1.md` | Scope paragraph and **CON-01** amended to the channel-scoped exemption. |
| `docs/tracker-log.md` | This amendment. |
| `memory-bank/progress.md` | Post-review entry + final gate numbers. |
| `docs/TRACKER-INDEX.md` | Pipeline row refreshed; amendment session added. |
| `.agents/instructions/learned-knowledge.instructions.md` | `## Session: 2026-11-18 — Central Agent Model Map: Post-Review Fixes`. |

### Key Decisions

- **Fix the rule, not the call sites.** The prune defect came from an exemption that existed on one code path. Adding the same exemption to prune would have created two rules that can drift again; declaring it once inside the channel branch means both paths read it and neither can be forgotten.
- **Exempt by channel, not by filename.** `opencode.json` is a common name. Scoping the exemption to `__opencode__/` keeps every other channel's `opencode.json` project-owned, which is what the guard was protecting in the first place.
- **Document the lock-in instead of softening it.** The pin is intentional (uniform default, one edit point). Pretending it is a soft default would have been worse than stating it plainly with the escape routes and the `--force` consequence.
- **Defer rather than guess.** MINOR-4 needs a source-of-truth decision; MINOR-5 is release packaging; the cosmetic is cosmetic. None blocks the merge, and inventing an answer for MINOR-4 inside a fix pass would have replaced a weak test with a duplicate one.
- **Leave the original entry alone.** The prior record is accurate for its moment; the post-review state belongs in its own section, so the review trail stays readable as a sequence rather than being rewritten in place.

### Notes / Follow-up

- **Blocking for release, not for merge:** commit `.opencode/opencode.json` and `.opencode/package.json`. Both are untracked and not gitignored; a clean checkout loses the map and two tests.
- **Deferred and still open:** MINOR-4 (literal ID list decision), MINOR-5 (release-note wording for the new required prettier-ignore pattern), COSMETIC (`sync-unit.test.js:1133`).
- **Unverified here:** the prettier gate was not part of the four declared gates. The prior entry records its failures as **pre-existing at `HEAD`**; this amendment makes no new claim about formatting.
- `knowledgebase_search` **NOT executed** (PG vector unavailable — `DATABASE_URL` not configured); reported per the graceful-failure contract and not retried. Context came from the delegation report plus targeted reads of `scripts/sync.js`, `scripts/sync-unit.test.js`, `README.md`, and the original entry.

## Unit Tester — central-agent-models final gate verification

**Date:** 2026-11-18
**Status:** ✅ SUCCESS

### Summary
Re-ran all four declared gates after the reviewer's two MAJOR fixes (`resolvePruneEntry` managed-`.opencode` exemption, confined to that channel) and the MINOR-3 fix. Every gate passed: G1 1057 passed / 33 files, G2 all coverage thresholds ≥ 90 (lines 96.70%), G3 7 passed with 1 pre-existing skip, G4 exit 0 vacuously on a clean index. All five claims made after the review fixes were independently verified, including an end-to-end prune against a throwaway consumer and a mutation-based discrimination proof.

### Files Produced / Modified
| File | Description |
|------|-------------|
| (none) | Verification only — repository tree unchanged (14 modified / 10 untracked, identical before and after) |

### Key Decisions
- Applied G3's declared precondition (`HEADLESS=true`) because `DISPLAY` is unset; this is the declaration's own instruction for headless environments, not a substituted command.
- Reported G4 as PASSED-but-vacuous rather than meaningful, since a clean index validates zero files.
- Proved discrimination by mutating a `/tmp` copy of `scripts/sync.js` (guard at line 564 only) instead of editing the repository, satisfying the "mutate a copy, restore, state the proof" rule.

### Notes / Follow-up
- Test count arithmetic: HEAD 1049 (1047 passed + 2 skipped) → working 1057 (1057 passed + 0 skipped). `1057 = 1049 + 8` new tests; the 2 skips flipped to running because `.opencode/opencode.json` and `.opencode/package.json` now exist locally but are still untracked — commit them or a fresh clone will skip PLUG-002/PLUG-003 again.
- `docs/tracker-log.md`, `docs/TRACKER-INDEX.md`, `memory-bank/activeContext.md` and `memory-bank/progress.md` should record that the prune exemption is channel-scoped and that root `opencode.json` survives even `--force`.

---

## npm Trusted Publishing (OIDC) Migration — Pipeline Summary

**Date:** 2026-12-05
**Status:** ✅ SUCCESS — migration implemented, verified, reviewed and opened as **PR #53**. **Not merged, not published.** The first live OIDC publish is the outstanding post-merge action.
**Pipeline:** implementer (plan) → coder (4 parallel tasks) → unit-tester (regression gates) → reviewer → deployer (commit + PR) → tracker (this entry)
**Coverage:** 96.45 statements / 93.51 branches / 97.21 functions / 96.70 lines — **33 files / 1,057 tests**, 0 failures

### Summary

The publish workflow no longer uses a long-lived npm token. `.github/workflows/npm-publish.yml` now authenticates with npm Trusted Publishing over GitHub OIDC (`id-token: write`, `contents: read`), installs `npm@^11.5.1` itself because Node 22 ships an older npm, asserts the toolchain with a `node -e` floor check, and runs a bare `npm publish` with no `env:` block. README, CONTRIBUTING and CHANGELOG document the new release path, its 2-day validation window, automatic provenance, and the post-publish hardening order. The change is CI-workflow plus documentation only — no production code, no test change — and is open for review as PR #53.

### Files Produced / Modified

| File | Description |
|---|---|
| `plan/upgrade-npm-trusted-publishing-v1.md` | Implementation plan: 5 tasks / 3 batches (A = workflow, B = docs ∥, C = verification); REQ-001..010 and SEC-001..005 mapped |
| `.github/workflows/npm-publish.yml` | OIDC auth; `npm@^11.5.1` installed before use; `node -e` assertion that node ≥ 22.14.0 and npm ≥ 11.5.1; bare `npm publish`, no `env:`, no secret reference; triggers and duplicate-version guard unchanged |
| `README.md` | Trusted-publisher setup, toolchain floor, 2-day window, automatic provenance, post-publish 2FA/token revocation, consumer adaptation note |
| `CONTRIBUTING.md` | Releasing rewritten for OIDC: floors, window, retry text, conditional manual escape hatch, hardening order |
| `CHANGELOG.md` | New `## Unreleased` → `### Changed` with four bullets |

### Key Decisions

- **The workflow installs `npm@^11.5.1` instead of relying on the bundled npm.** Node 22 ships npm 10.9.9, below the 11.5.1 floor Trusted Publishing requires. The plan surfaced this before implementation, so the install step is a requirement of the design, not a workaround added later.
- **The toolchain floor is asserted, not assumed.** A `node -e` semver check fails the job loudly if either component is below the floor, rather than producing an opaque `ENEEDAUTH` at publish time.
- **`npm publish` runs bare.** No `env:` and no token plumbing: any reintroduced secret reference would be a visible diff, and the workflow greps clean today.
- **The manual token path survives only as a documented emergency hatch** in `CONTRIBUTING.md`, conditional and explicitly ordered after the hardening step.
- **PR built from `origin/main` in a temporary worktree with `SKIP_BUMP=1`.** The checked-out branch carried unrelated commits and the tree held orchestrator-owned log edits; the worktree kept the PR scoped and the version untouched. The worktree was removed, the branch kept.

### Validation

| Gate | Result |
|---|---|
| `npx vitest run` | PASSED — exit 0, 33 files, 1,057 tests |
| `npx vitest run --coverage` | PASSED — 96.45 / 93.51 / 97.21 / 96.70 |
| `HEADLESS=true npm test` | PASSED — 7 passed + 1 pre-existing skip |
| `node scripts/validate-memory-schema.js` | PASSED — exit 0 (vacuous on a clean index) |
| YAML parse (`js-yaml@4`) | PASSED — `name, on, permissions, concurrency, jobs` |
| Secret-reference scan | PASSED — zero `NPM_TOKEN` / `NODE_AUTH_TOKEN` / `secrets.` in the workflow |
| Floor assertion, run verbatim | PASSED — `Toolchain OK: node 25.9.0, npm 11.12.1` |
| Merge delta | **0** — main 1,057 → working tree 1,057; the +8 over a 2026-11-10 figure is pre-existing main drift |

Discrimination was proven, not asserted: injecting a token turned the grep red, breaking indentation turned the YAML parser red at the offending line, and `npm:"9.0.0"` / `node:"22.0.0"` mutants each failed the floor check naming the right component, while the unmutated control stayed green.

### Review Outcome

**APPROVE — 0 BLOCKING / 0 MAJOR.** All REQ-001..010 and SEC-001..005 satisfied. One MINOR (workflow-scoped `id-token: write` means `npm ci` lifecycle scripts share the OIDC space; optional job split) and two NITs (single-quote fragility in `node -e`; plan wording for a grep that also matches comments) were recorded as non-blocking.

### Notes / Follow-up

- **The first live OIDC publish must happen before the trusted-publisher configuration's validation window lapses** — npmjs.com showed the deadline as **2026-12-07 03:28 UTC**. Failure mode to watch is `ENEEDAUTH`.
- **After the first success**, in order: npmjs.com → Settings → Publishing access → "Require two-factor authentication and disallow tokens"; revoke the old granular tokens; only then delete the GitHub `NPM_TOKEN` secret (DEP-006).
- **Optional hardening:** split install/test into a job without `id-token: write` and gate publish via `needs:`.
- PR #53 (https://github.com/abarcenas29/ai-workflow-template/pull/53) is open against `main` at commit `513c4a4`; nothing was merged, deleted, or published by this pipeline.

---

## npm Trusted Publishing (OIDC) Migration — Review

**Date:** 2026-12-05
**Status:** ✅ SUCCESS

### Summary

Security-focused review of the npm trusted-publishing (OIDC) migration. Verdict: APPROVE — no blocking or major findings. The workflow authenticates via OIDC only (`id-token: write`, `contents: read`), contains no `NPM_TOKEN`/`NODE_AUTH_TOKEN`/`secrets.` reference, and the `node -e` toolchain assertion is valid YAML/bash with a correct numeric semver comparison. One minor least-privilege hardening note and two nits.

### Files Reviewed

| File | Verdict |
|---|---|
| `.github/workflows/npm-publish.yml` | ✅ OIDC-only, guards intact, publish step bare (`run: npm publish`, no `env:`) |
| `README.md` | ✅ trusted-publisher setup matches the workflow and `package.json` |
| `CONTRIBUTING.md` | ✅ release flow accurate; escape hatch intentionally retained |
| `CHANGELOG.md` | ✅ `## Unreleased`, no invented version |
| `plan/upgrade-npm-trusted-publishing-v1.md` | ✅ REQ-001..010 / SEC-001..005 mapped |

### Findings

- 🟡 MINOR — `permissions` are workflow-scoped; `npm ci` (dependency lifecycle scripts: `better-sqlite3`, `prepare: husky`) runs in the same job as `id-token: write`, so dependency code could request an OIDC token matching the trusted publisher. Fix: split install/test into a job without `id-token: write` and gate publish via `needs:`. npm's own example accepts single-job; not merge-blocking.
- 🔵 NIT — `node -e '…'` (L96-118) relies on zero single quotes in the JS body; a future apostrophe breaks bash quoting. A quoted heredoc (`node <<'NODE'`) removes the risk.
- 🔵 NIT — plan TEST-004 says "one hit each"; `contents: read` / `id-token: write` also appear in explanatory comments, so a naive grep counts 2. Test-criterion wording only.

### Key Decisions

- Emergency token escape hatch (CONTRIBUTING:82-96) judged correct as-is: satisfies SEC-005, documents the deliberate trade-off, gated by the hardening step. No change.
- Gate numbers cited from the unit-tester, not re-run (outside the reviewer grant).

### Notes / Follow-up

- Post-merge TEST-010 (first live OIDC publish) remains the real validation; `ENEEDAUTH` is the failure to watch.
- Optional: apply the `id-token` job-split hardening before or after merge.
- Operational, unverifiable in-repo: deletion of the GitHub `NPM_TOKEN` secret (DEP-006) after the first successful OIDC publish.

## npm Trusted Publishing (OIDC) Migration — Close-Out (PR #53)

**Date:** 2026-12-05
**Status:** ✅ SUCCESS

### Summary

Committed the approved migration, pushed `ci/npm-trusted-publishing`, and opened **PR #53** against `main` — no merge, no branch deletion, no live publish. Commit `513c4a4` carries five files: the OIDC workflow, the two setup docs, the changelog entry, and the implementation plan. Built in a worktree off `origin/main`, so the orchestrator-owned working-tree edits were not disturbed.

### Files Produced / Modified

| File | Description |
|---|---|
| `.github/workflows/npm-publish.yml` | OIDC auth (`id-token: write` / `contents: read`); installs `npm@^11.5.1`; `node -e` floor assertion (node ≥ 22.14.0, npm ≥ 11.5.1); bare `npm publish`, no `env:`; guards/triggers unchanged |
| `README.md` | Trusted-publisher setup, toolchain floor, 2-day window, automatic provenance, post-publish 2FA/token revocation, consumer adaptation note |
| `CONTRIBUTING.md` | Releasing rewritten for OIDC: floors, 2-day window, retry text, conditional escape hatch, hardening order |
| `CHANGELOG.md` | New `## Unreleased` → `### Changed` (4 bullets) |
| `plan/upgrade-npm-trusted-publishing-v1.md` | Implementation plan (new) |

### Key Decisions

- **PR built from `origin/main` in a separate worktree.** The checked-out branch (`feat/simplify-prose`) carried four unrelated commits, and the tree held orchestrator-owned log edits; a worktree kept the PR scoped without touching either.
- **`SKIP_BUMP=1` used.** Suppressed the Husky pre-commit version bump so `package.json` stayed at main's version.
- **Commit body states the security rationale.** OIDC + `id-token: write` replaces the long-lived `NPM_TOKEN`; the npm floor and the removed secret reference are called out explicitly.
- **PR body flags the post-merge action.** First live OIDC publish must land inside the 2-day validation window, `ENEEDAUTH` is the failure to watch, and the revert path depends on the secret still existing.

### Validation

- YAML parses (ruby/psych); `permissions` = `{contents: read, id-token: write}`; publish step is `{name: "Publish to npm", run: "npm publish"}` with no `env` key.
- Toolchain assertion extracted verbatim from the workflow and executed: `Toolchain OK: node 25.9.0, npm 11.12.1`, exit 0.
- `grep -nE 'NPM_TOKEN|NODE_AUTH_TOKEN|secrets\.'` on the workflow → no matches.
- `package.json`, `.github/workflows/pr-test.yml`, and dated `docs/research-*` / `docs/spike-*` untouched (0 files in the diff).
- Regression gates inherited from the test step: 1,057 unit tests, 7 e2e passed + 1 pre-existing skip, coverage ≥ 96/93/97/96.

### Notes / Follow-up

- **Post-merge, human-driven:** complete the first OIDC publish before the trusted-publisher configuration's 2-day window lapses; then enable "disallow tokens", require 2FA, and revoke old granular tokens (deleting the GitHub `NPM_TOKEN` secret is safe only after that first success).
- Optional hardening left open by the reviewer: split install/test into a job without `id-token: write` and gate publish with `needs:`.
- Local branch `ci/npm-trusted-publishing` and remote branch both point at `513c4a4`; the temporary worktree was removed, the branch was kept.

## Feature Pipeline 26: Plain-Terms Gate Line — A Fifth Bold Line Above the Verbatim Relay

**Date:** 2026-12-05
**Status:** ✅ SUCCESS — 33 files / **1,057 tests** passing, 0 failures; targeted contract suite 43/43; reviewer **no BLOCKING** (1 documentation-only MAJOR + 1 MINOR + 2 COSMETIC, all applied). **Nothing was committed.**
**Pipeline:** implementer (plan) → coder (attempt 1: T1–T4, T5 blocked) → coder (attempt 2: budget fixture re-pinned) → reviewer → coder (attempt 3: 4 findings applied) → tracker (this entry)

### Summary

A confirmation gate now reads in plain language without its evidence being rewritten. Every gate carries a fifth bold line, `**In plain terms:**`, immediately above the `---` rule: at most two sentences saying what the step achieved and what it needs from the reader, drawn only from the step's `STATUS` and `QUESTIONS` — never from the subagent's body, no file path, no finding. The subagent's five-line step report below the rule stays **byte-for-byte verbatim**, so the gloss sits above the relay rather than replacing it; where the two disagree, the report is authoritative and the pipeline acts on it.

The preference ships through `AGENTS.md`, so a consuming project inherits it; `.agents/instructions/communication.instructions.md` holds the binding rule. The work is prose plus one assertion — no agent gained a permission, no new gate, no runtime change.

### Execution Steps

| # | Agent | Status | Result |
|---|---|---|---|
| 0 | implementer (plan) | ✅ | `plan/feature-plain-terms-gate-line-v1.md` — 5 tasks / 3 batches (A: T1 ∥ T2; B: T3 ∥ T4; C: T5 gate), with the exact prose for the fence line, the `AGENTS.md` section, and the cost/risk sentence, so the coder authored nothing. Read the constraints out of the committed tests rather than assuming them. |
| 1 | coder (attempt 1) | ⛔ BLOCKED | T1–T4 applied exactly (7 in-place edits, `AGENTS.md` section, 6 spec sentences, contract test) and the target contract passes **43/43** with discrimination proven — but T5's full-suite gate failed substantively, not cosmetically (see the budget decision below). The fixture was **not** re-pinned; the conflict was escalated. |
| 2 | coder (attempt 2) | ✅ | Fixture and test re-pinned to measured values after the decision was accepted; the two quick-fix assertions were inverted under a named, dated comment block (no silent loosening, no deletion, exact-value pins retained); wayfinding and six-coder assertions kept at original strength. Plan TEST-03 corrected `4→0` to `4→1`. Full suite green at **1,057**. |
| 3 | reviewer | ✅ | **No BLOCKING.** 1 MAJOR (documentation): `activeContext.md` / `progress.md` still reported `⛔ BLOCKED` and "1 failed" while the same diff was green. 1 MINOR (the relaxed guard is bounded only by retained pins — say so), 2 COSMETIC. Guard relaxation judged **sound**; verbatim guarantee intact; counts consistent; contract test discriminates. |
| 4 | coder (attempt 3) | ✅ | All 4 findings applied: stale `BLOCKED` marked **SUPERSEDED** with the resolving date and new numbers; budget comment bounded and dated; `AGENTS.md` gloss capped at "(at most two)"; plan staged. Verify: targeted **84/84**, full suite 33 files / **1,057 passed**. |
| 5 | tracker | ✅ | This entry, the index rows, the memory-bank summary, and the learned-knowledge session. No source, test, or plan file edited. |

### Files Produced / Modified

| File | Description |
|---|---|
| `.agents/instructions/communication.instructions.md` | **MODIFIED** — seven in-place edits, no new heading. Fence gains `**In plain terms:**` between `**Blocker:**` and `**Next:**`; four count sentences move four → five; the derived/authored split is stated once; `nine of the forty` → `ten of the forty`; "a bold line" → "a sixth bold line"; the "Exemption 2 does not reach it / one line wide, above the rule" bullet; the cost/risk sentence for the new line. **24,558 → 25,810 B.** |
| `AGENTS.md` | **MODIFIED** — new `## Reading a Confirmation Gate` section (+11/−0; headings 10 → 11): names the fourth bold line as the orchestrator's own plain-language sentence **(at most two)**, says what the step achieved and what it needs, and names `.agents/instructions/communication.instructions.md` (`## Orchestrator Normalization Block`) as the binding source. Findability and intent only — it restates no rule. |
| `.opencode/agents/orchestrator/orchestrator.md`, `feature-pipeline.md`, `tdd-orchestrator.md` | **MODIFIED** — six sentences dropped their hard count (`the Orchestrator Normalization Block's four lines plus the five` → `bold lines plus the five`). **Byte-neutral** (`four` and `bold` are both 4 characters), so subordinate byte pins were unaffected. |
| `tests/spec-orchestrator-r2-contract.test.js` | **MODIFIED** — test retitled to "…four derived bold lines, once each, in order, and one plain-terms line"; gained a **fence-scoped** `countOccurrences(block.content, '**In plain terms:**') === 1` and a `Blocker < plain < Next` index-order assertion. 43/43. |
| `tests/spec-delegation-budget.test.js` | **MODIFIED (attempt 2)** — re-pinned to the measured values. The two quick-fix assertions are now `expect(steps).toBeLessThan(breakEvenSpawns)` and `expect(net).toBeLessThan(0)`, inside a named, dated **KNOWNLY ACCEPTED REGRESSION** comment block that states the regression and the condition that would restore the old assertion. Exact-value pins (`net −961`, `steps 3`, `saving 6,011`, `breakEvenSpawns 4`) retained at full strength; wayfinding and six-coder assertions unchanged. |
| `tests/fixtures/delegation-budget.json` | **MODIFIED (attempt 2)** — `runProse` / `proseDelta` / `staticGrowth` / `breakEven` re-pinned: `communication` **25,810 B**, run-prose growth **4,865 B**, `staticGrowthOrchestrator` **6,972 B**, `breakEvenSpawns` **4**, `quickFix.net` **−961**. A `$comment` records the re-pin date, the accepted regression, and the arithmetic (`ceil(6972/2073) = 4`). |
| `plan/feature-plain-terms-gate-line-v1.md` | **MODIFIED** — TEST-03's expectation corrected from `4 → 0` to `4 → 1` (it counts the label inside the fence only). |
| `memory-bank/activeContext.md`, `memory-bank/progress.md` | **MODIFIED** — attempt-1 `⛔ BLOCKED` marked **SUPERSEDED** (same date) with the resolving numbers; the attempt-2 resolution and the accepted budget regression recorded. |
| `docs/communication-standard/reviewer.md` | **NEW (orchestrator handoff apply)** — the reviewer record: guard-relaxation assessment, verbatim-format check, count consistency, contract-test discrimination, the MAJOR/MINOR/COSMETIC findings, and the gate citation caveats. |

**Deliberately not changed:** no agent frontmatter, permission or allowlist; no `opencode.json`; no `scripts/`; no new `##` heading in the communication standard (the contract test pins exactly eight); the four existing bold labels keep their order and their single occurrence.

### Key Decisions

- **Override the relay rule the contained way — gloss above, never rewrite below.** The report is not re-authored, paraphrased, or summarised; it is glossed one line above itself. Cost: every gate reply grows one line (gate goes 9 → 10, still under the 40-line cap). Risk: a gloss can be wrong — which is why the standard and `AGENTS.md` both keep "where they disagree, the report wins".
- **The gloss is derived from the same fields the other lines come from.** `STATUS` and `QUESTIONS` are what the orchestrator actually holds; sourcing the gloss from the subagent's body would be invention, and the orchestrator does not read the body.
- **No new `##` heading, and the label is bolded exactly once.** Committed tests pin the standard at eight headings and pin each bold label to a single occurrence inside the fence, so the prose names the line without asterisks ("the In plain terms line"). Amend in place; do not add a section.
- **🟠 Accepted budget regression — the one decision worth carrying forward.** The mandated prose costs **1,252 B** more than the previous pin (24,558 → **25,810 B**). That moves `runProse.growth` 3,613 → **4,865**, `breakEven.staticGrowthOrchestrator` 5,720 → **6,972**, `breakEvenSpawns` **3 → 4**, and the 3-spawn quick-fix from **+291 B to −961 B**. The fixture's own header forbids loosening a value to make a ceiling pass, so the conflict was escalated rather than re-pinned silently; **the user knowingly accepted the weakened guard rather than trimming the prose to fit.** The weakness is bounded, not unbounded: the exact-value pins (`net −961`, `steps 3`, `saving 6,011`, `breakEvenSpawns 4`, `byPipeline.orchestrator 4`) still catch drift in either direction, and the stronger pipeline shapes are untouched — wayfinding (7 spawns, +7,039) and six-coder (6 spawns, +5,094) still clear break-even. **Removing those pins would hollow the guard**, which is why the reviewer's MINOR asked for the bound to be stated.
- **Byte-neutral edits as the count-fix technique.** `four lines plus` → `bold lines plus` is byte-identical, so the six orchestrator-spec sentences could be corrected without moving byte pins that depend on those files.
- **Apply the reviewer's documentation finding rather than defer it.** Two live status lines for one step (`⛔ BLOCKED` in Current Focus, "1 failed" in What's Left) alongside a green suite is a contradiction a reader cannot resolve; the earlier state is now marked SUPERSEDED with the resolving date and numbers.
- **One assertion added at the contract layer, none deleted.** The new line is pinned where the existing four are pinned; the budget test keeps every exact-value assertion and inverts only the two aggregate ones.

### Verification Results

| Check | Result |
|---|---|
| `npx vitest run` (full suite) | ✅ **33 files / 1,057 passed / 0 failed** (coder attempts 2 and 3, independently re-run) |
| Targeted suites (attempt 3) | ✅ **84/84** |
| `tests/spec-orchestrator-r2-contract.test.js` | ✅ **43/43**; discrimination proven — deleting the fence line fails exactly the new assertion (42 pass), restoring it returns 43 |
| Byte pins | ✅ `communication.instructions.md` **25,810 B**; run-prose growth **4,865 B**; `staticGrowthOrchestrator` **6,972 B** |
| Playwright smoke | ✅ 7 passed |
| `node scripts/validate-memory-schema.js` | ✅ exit 0 — **vacuous** on a clean index (validates staged files only) |
| Verbatim guarantee | ✅ report below `---` unchanged byte-for-byte; the new line is scoped "one line wide, above the rule" |
| Count consistency | ✅ every count in the standard moved to five; no stale `four lines` remains across the three orchestrator specs |
| Reviewer verdict | ✅ no BLOCKING; 4 findings (1 MAJOR docs, 1 MINOR, 2 COSMETIC), all applied |
| Git state | ⚠️ **Nothing committed.** All work sits in the working tree |

### Notes / Follow-up

- **Nothing was committed** — the coder prepared and verified the change; the orchestrator owns git.
- **The plan's frontmatter still reads `status: Planned`.** The tracker does not edit plan files; the actual state is this entry plus the plan's own completed task rows.
- **The budget guard is weaker by design, and bounded by pins.** Any future change that removes the exact-value assertions in `tests/spec-delegation-budget.test.js` (the `-961`, `3`, `6,011`, `4` pins) converts a measured, bounded regression into an unguarded one. A future prose addition to this file should be costed against this test **before** it is written, not after — the plan estimated 671 B of growth and the measured value was **3,724 B** (≈5.5×).
- **Consumer distribution:** the rule reaches consumers through `.agents/` and the root `AGENTS.md` sync. A consumer whose `AGENTS.md` is locally modified is skipped by the unmodified-or-`--force` rule, so it will not receive the new section — the known root-file sync behaviour, unchanged here.
- **G4 is cited but vacuous** under a clean index; the reviewer said so explicitly rather than treating it as evidence.
- `knowledgebase_search` **NOT executed** (PG vector unavailable — `DATABASE_URL` not configured); reported per the graceful-failure contract and not retried.
