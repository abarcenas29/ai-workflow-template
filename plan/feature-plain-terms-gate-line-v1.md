---
goal: "Add one orchestrator-authored bold line, **In plain terms:**, above the --- rule at every confirmation gate so a relayed step report reads plainly, while the five-line report below the rule stays byte-for-byte verbatim; ship the preference to consumers through AGENTS.md."
version: 1
date_created: 2026-11-29
status: Completed
tags: [feature, communication, orchestrator, confirmation-gate, verbatim-relay, agents, distribution, markdown, contract-test]
---

# Feature — Plain-Terms Line at the Confirmation Gate (v1)

## Introduction

**Status:** ✅ Completed (2026-12-05)

A consumer reading a confirmation gate gets two things at once: four derived bold lines the
orchestrator wrote, then the subagent's five-line step report, relayed verbatim. The second
half is often the harder read — `STATUS: done` plus `HANDOFF:` path is a machine shape, and
the reader has to translate it. The user's decision is to **override the verbatim-relay rule
the contained way** rather than by relaxing it: the report is not re-authored, it is *glossed*
one line above itself.

The mechanism, settled by the orchestrator and validated here against the files:

| Part | What it does |
|---|---|
| **(a)** | The five-line report stays byte-for-byte verbatim below the `---` rule. |
| **(b)** | One orchestrator-authored bold line, `**In plain terms:**`, ≤2 sentences, sits above the rule as the fifth bold line. |
| **(c)** | A short `AGENTS.md` section ships the preference to every consuming project. |

Three facts found while reading the targets shape the plan and are not re-litigated:

1. **The block has exactly four places that assert a count** — `.agents/instructions/communication.instructions.md:389`
   ("Four bold lines"), `:403` ("The four bold lines are derived from it"), `:412-413`
   ("four bold / lines plus five report lines: nine of the forty"), `:414-417` ("Neither shape
   adds a bold line"). All four must move from four to five, or the same section contradicts
   itself.
2. **A committed contract test already pins this file** — `tests/spec-orchestrator-r2-contract.test.js:672-684`
   asserts *exactly eight* `## ` headings, and `:687-706` asserts each of the four bold labels
   occurs exactly once, in order, inside a fence. Adding a `##` section breaks the first;
   repeating a bolded label in prose breaks the second. Both are avoidable, and the plan
   avoids them by construction.
3. **The orchestrator specs duplicate the count** — six sites read "the Orchestrator
   Normalization Block's four lines plus the five": `orchestrator.md:248`,
   `feature-pipeline.md:209`, `tdd-orchestrator.md:230`, `:287`, `:343`, `:442`. The section
   opens by claiming specs carry a pointer, never a duplicate (`:370-372`); these six lines are
   the exception, and after this change they state a false count. Fixing them is the only way
   the standard and the specs stay in agreement.

Scope is one instruction file, one root doc, three orchestrator specs and one test file. No
agent gains a permission, no new agent, no new gate, no runtime change.

## Parallel Execution Summary

| Batch | Tasks | Can run in parallel? | Depends on |
|-------|-------|---------------------|------------|
| A | T1, T2 | Yes — different files, no shared text | — |
| B | T3, T4 | Yes — T3 edits three specs, T4 edits one test; neither reads the other | A (T3 needs T1's settled shape; T4 pins the line T1 defines) |
| C | T5 | No (single) — one verification gate covering A and B | A, B |

The comms-standard edit (T1) and the `AGENTS.md` edit (T2) are genuinely independent: T2
states the preference and points at the source, and contains no rule that T1 could contradict.
Everything downstream — the count fix in the specs (T3) and the test pin (T4) — is only
correct against T1's final wording, so it cannot start earlier. T5 verifies the whole set and
must run last.

## Requirements & Constraints

| ID | Requirement |
|----|-------------|
| REQ-01 | A confirmation gate carries exactly five bold lines above the `---` rule, in order: bottom line, files, blocker, **in plain terms**, next. Four are derived from report fields; the fifth is orchestrator-authored. |
| REQ-02 | The five-line report below the `---` rule remains byte-for-byte verbatim. No re-authoring, no paraphrase, no replacement, no omission. |
| REQ-03 | The plain-terms line is ≤2 sentences, drawn only from the five captured lines (`STATUS`, and `QUESTIONS` when it is not `none`) — never from the subagent's body, which the orchestrator does not read (`orchestrator.md:245`). |
| REQ-04 | The plain-terms line carries no file path, no finding, and no fact absent from the report. It glosses; it does not add evidence. |
| REQ-05 | Where the gloss and the report disagree, the report is authoritative and the pipeline acts on it. |
| REQ-06 | `AGENTS.md` gains one short section stating the preference in plain language and naming `.agents/instructions/communication.instructions.md` (`## Orchestrator Normalization Block`) as the binding source. Findability and intent only — no restatement of the rules. |
| REQ-07 | The preference ships by default to every consumer: it lives in shipped files (`.agents/`, `AGENTS.md`), not in `AGENTS.project.md`, which is opt-in per project. |
| CON-01 | Zero new `## ` headings in `.agents/instructions/communication.instructions.md` — the file stays at eight, pinned by `tests/spec-orchestrator-r2-contract.test.js:672-684`. Amend the existing `## Orchestrator Normalization Block` section in place. |
| CON-02 | The literal bold string `**In plain terms:**` appears exactly once in `.agents/instructions/communication.instructions.md`, inside the fenced template block. Prose refers to it without asterisks ("the in-plain-terms line" / "In plain terms"), because `:687-706` counts each other bold label exactly once. |
| CON-03 | No re-ordering of the four derived labels: bottom line → files → blocker → next must stay ascending in the file, because `:697-700` asserts index order. The new line is inserted between blocker and next. |
| CON-04 | No new exemption and no lifted cap: the relay stays governed by Exemption 2 (`:279-281`), and the gate grows from nine to ten reply lines, still under the 40-line cap (`:261`). |
| CON-05 | Do not hand-edit `.agents-sync-manifest.json`, and do not run `npm run sync -- --force` inside this repository (see DEP-03). |
| SEC-01 | No permission, allowlist, or agent grant changes. This is prose plus one assertion; it hands no agent new reach. |

## Implementation Steps

### Phase 1 — The standard and the shipped preference (Batch A — Parallel)

| Task ID | Description | File(s) | Batch | Dependencies | Completed |
|---------|-------------|---------|-------|--------------|-----------|
| T1 | Amend `## Orchestrator Normalization Block` in place with the seven edits specified in [T1 — exact edits](#t1--exact-edits-communicationinstructionsmd). Fence gains one line; four count sentences move from four to five; the derived/authored split is stated once; cost and risk for the new line are appended. | `.agents/instructions/communication.instructions.md` | A | — | |
| T2 | Insert the new `## Reading a Confirmation Gate` section before `## Instructions Reference`, using the exact prose in [T2 — exact text](#t2--exact-text-agentsmd). | `AGENTS.md` | A | — | |

#### T1 — exact edits (communication.instructions.md)

All anchors verified on disk at 2026-11-29. Apply in file order; every edit is a text
replacement, none moves a heading.

**T1.1 — the fenced template (`:380-387`).** Current lines `381-384` are the four bold
lines; the fence closes at `387`. Insert one line **between** `**Blocker:**` and `**Next:**`,
so the fence reads exactly:

````markdown
**Bottom line:** <one sentence>
**Files:** <paths, verbatim>
**Blocker:** <none, or what is needed>
**In plain terms:** <at most two sentences: what this step achieved, and what it needs from you>
**Next:** <one step>
---
<sub-agent output, verbatim and unmodified>
````

Why between blocker and next rather than last: REQ-03 derives the line from `STATUS` and
`QUESTIONS`, and blocker is where `QUESTIONS` lands; `Next:` stays the closing action, which
is the line a reader acts on. This also satisfies CON-03.

**T1.2 — the count bullet (`:389-391`).** Replace

```
- Four bold lines in that fixed order, then a `---` rule, then the sub-agent's
  output verbatim — no re-authoring, no paraphrase, no summary replacing the
  output.
```

with

```
- Five bold lines in that fixed order, then a `---` rule, then the sub-agent's
  output verbatim — no re-authoring, no paraphrase, no summary replacing the
  output. Four of the five are read off the report's fields; the fifth, In plain
  terms, is written by the orchestrator and is the only line that is not a field
  reading.
```

**T1.3 — the derivation bullet (`:402-406`).** The sentence currently opens "The four bold
lines are derived from it", wrapped across `:403-404` after "bold". Replace that clause (re-wrap
as needed) with "The four bold lines that are field readings are derived from it", and append
this sentence to the end of the same bullet:

```
  The fifth, In plain terms, is drawn from the same five captured lines — `STATUS` read in
  ordinary words, plus `QUESTIONS` when it is not `none` — and never from the sub-agent's
  body, which the orchestrator has not read.
```

**T1.4 — the nine-line arithmetic (`:412-413`).** Replace

```
  lines plus five report lines: nine of the forty a reply may use.
```

so the sentence reads "Uncut, a gate is five bold / lines plus five report lines: ten of the
forty a reply may use." (Only `four` → `five` and `nine` → `ten`; keep the wrap.)

**T1.5 — the shape bullet (`:414-417`).** Replace `a bold line or re-authors the report.`
with `a sixth bold line or re-authors the report.` — still true, and now true about the right
baseline.

**T1.6 — the no-exemption bullet (`:418-421`).** Keep every existing sentence word for word
(REQ-02 depends on them). Insert this bullet text immediately after "so Exemption 2 still
governs." and before "The report is lossy by design:":

```
  The In plain terms line is not relayed text, so Exemption 2 does not reach it: it is the
  orchestrator's own sentence, capped at two, carrying no path, no finding, and no fact the
  five captured lines do not already hold. It sits above the `---` rule, and everything below
  that rule is untouched — the permission granted here is one line wide, above the rule.
```

**T1.7 — cost and risk (`:423-430`).** Leave the existing cost/risk sentences intact and
append, to the same paragraph:

```
Cost of the plain-terms line: one more line per gate, ten instead of nine, and a second place
a misreading of the step can appear. Risk: a gloss can contradict the report it glosses — it is
bounded to two sentences, carries no path and no finding of its own, and where the two
disagree the verbatim report is what the pipeline acts on and what the reviewer flags.
```

Validation for T1: `grep -c '\*\*In plain terms:\*\*' .agents/instructions/communication.instructions.md`
→ `1`; `grep -c '^## ' <same file>` → `8`; `grep -c 'four bold lines'` → `0`;
`grep -c 'nine of the forty'` → `0`.

#### T2 — exact text (AGENTS.md)

Insert after the `## Core Workflow` list (line 21 is its last item, line 22 is blank) and
before `## Instructions Reference` (line 23). One section, seven prose lines:

```markdown
## Reading a Confirmation Gate

When an orchestrator pauses at a confirmation gate it prints a short block, then the
subagent's five-line step report unchanged. The fourth bold line of that block,
`**In plain terms:**`, is the orchestrator's own plain-language sentence saying what the step
achieved and what it needs from you — read that line first when the report beneath it is dense.
The report itself is the evidence: it is relayed verbatim and never rewritten, and where the
two disagree the report wins. Cost: one extra line per gate. Risk: a gloss can be wrong, which
is why the verbatim report stays authoritative. The binding rules for both live in
`.agents/instructions/communication.instructions.md`, `## Orchestrator Normalization Block`.
```

Why here: `## Core Workflow` ends on the agent a reader will next invoke, so the gate is the
first thing they meet after it, and `## Instructions Reference` immediately below carries the
`Communication style` row (`AGENTS.md:46`) that the pointer lands on. Placing it under
`## Project-Specific Rules` instead would file a shipped default under the project-owned
override heading, which would misread.

Validation for T2: `grep -n 'Reading a Confirmation Gate' AGENTS.md` → one hit at the new
line; `grep -c '^## ' AGENTS.md` increases by exactly one; no existing line altered
(`git diff --stat AGENTS.md` → one insertion, zero deletions).

### Phase 2 — Count consistency and the pinning test (Batch B — depends on A)

| Task ID | Description | File(s) | Batch | Dependencies | Completed |
|---------|-------------|---------|-------|--------------|-----------|
| T3 | Replace the stale hard count in all six gate sentences: `four lines plus the five` → `bold lines plus the five`, so the count lives only in the standard. No other wording changes. | `.opencode/agents/orchestrator/orchestrator.md:248`, `.opencode/agents/orchestrator/feature-pipeline.md:209`, `.opencode/agents/orchestrator/tdd-orchestrator.md:230,287,343,442` | B | T1 | |
| T4 | Pin the new line in the existing contract test: scope it to the extracted fence, assert exactly one `**In plain terms:**` inside it, and assert it sits between `**Blocker:**` and `**Next:**`. Rename only the test title. | `tests/spec-orchestrator-r2-contract.test.js:687-706` | B | T1 | |

**T3 detail.** Six sites, one replacement each. The exact current strings:

| File:line | Current fragment | Replacement |
|---|---|---|
| `orchestrator.md:248` | `Normalization Block's four lines plus the five verbatim` | `Normalization Block's bold lines plus the five verbatim` |
| `feature-pipeline.md:209` | `Normalization Block's four lines plus the five lines verbatim` | `Normalization Block's bold lines plus the five lines verbatim` |
| `tdd-orchestrator.md:230` | `Normalization Block's four lines plus the five lines in their captured form` | `Normalization Block's bold lines plus the five lines in their captured form` |
| `tdd-orchestrator.md:287` | same as `:230` | same as `:230` |
| `tdd-orchestrator.md:343` | same as `:230` | same as `:230` |
| `tdd-orchestrator.md:442` | same as `:230` | same as `:230` |

Dropping the numeral (rather than changing it to "five") is deliberate: the section states the
count, and a numeral in six specs is six copies that drift again at the next change. This keeps
`communication.instructions.md:370-372` true — the specs point, the standard counts.
Validation: `grep -rn 'four lines plus' .opencode/agents/` → no output.

**T4 detail.** In `tests/spec-orchestrator-r2-contract.test.js`, extend the test at `:687`
after the existing per-label fence assertions (`:702-705`):

```js
expect(
  countOccurrences(block.content, '**In plain terms:**'),
  'the normalization fence must carry exactly one plain-terms line'
).toBe(1)
const plainIndex = block.content.indexOf('**In plain terms:**')
expect(
  plainIndex > block.content.indexOf('**Blocker:**') &&
    plainIndex < block.content.indexOf('**Next:**'),
  'the plain-terms line must sit between Blocker and Next'
).toBe(true)
```

Rename the test title to `communication.instructions.md keeps the four derived bold lines, once each, in order, and one plain-terms line`.
The count is scoped to `block.content`, not the whole file, because CON-02 permits the prose to
name the line in words — and the fence is what the orchestrator copies.
Validation: `npx vitest run tests/spec-orchestrator-r2-contract.test.js` → all green, including
the eight-heading and four-label cases untouched.

### Phase 3 — Verification gate (sequential, single task)

| Task ID | Description | File(s) | Batch | Dependencies | Completed |
|---------|-------------|---------|-------|--------------|-----------|
| T5 | Run the deterministic gate set in [Testing](#testing) and confirm every check; record the outputs in the step report. No edits in this task — a failing check sends the work back to T1/T2/T3/T4. | — (commands only) | — | T1, T2, T3, T4 | |

## Alternatives

| ID | Alternative | Why rejected |
|----|-------------|--------------|
| ALT-01 | Fold the plain reading into the existing bottom line — no new line, no rule change. | Cheapest option (cost: zero new lines; risk: none added). Rejected by the user's decision, and the reason holds on inspection: the bottom line is derived from `STATUS` plus one sentence (`:404-405`), so it inherits the report's register, which is the register the user wants translated. A separate line is what makes "plain" checkable as its own thing. |
| ALT-02 | Re-author or summarise the report below the rule — the direct override. | Rejected by the user in favour of containment. Cost of the direct route: it rewrites Exemption 2 (`:279-281`), the byte-for-byte guarantee (`:418-419`), "every finding survives" (`:392-394`) and the reviewer's S2 verbatim exclusion (`:73-75`) in one move. Risk: four guarantees weaken at once and the loss is invisible at the gate, because nothing below the rule is compared against a source. |
| ALT-03 | Ship the preference as an `AGENTS.project.md` house-style override (`:432-443`). | Zero template change; each project opts in and owns the edit. Rejected because the user wants consumers to *receive* the preference, not to be told how to write one — a default that ships is the requirement. Cost of the chosen route: the preference is not per-project tunable; a project that dislikes it writes the override. |
| ALT-04 | Emit the plain-terms line only when the report looks dense. | Saves a line on simple gates. Rejected: "looks dense" is a per-gate judgement, so the shape varies run to run, no test can pin it, and the reader cannot rely on the line being there — the exact drift the fixed block was introduced to stop. |
| ALT-05 | Keep `four` in the three orchestrator specs and add the fifth only in the standard. | No spec edit. Rejected: those six sentences would assert a count the standard contradicts, and an orchestrator reading its own spec would emit four bold lines — the change would not reach the gate it was written for. |

## Dependencies

| ID | Dependency | Status |
|----|-----------|--------|
| DEP-01 | The block has one copy. Verified: `grep -rln 'Bottom line:\*\*\|Orchestrator Normalization' .agents/config/ README.md docs/agents/` → no output, so amending one section needs no synchronized edits elsewhere. | ✅ verified |
| DEP-02 | The reviewer's spot-check (`:65-95`) must keep working. Verified: S3 counts literal `##` headings (`:75-79`), and the new line is bold text, not a heading — plus it sits inside the reply's fenced payload, which S3 already treats as "text to append". **No change needed — verified S3 counts `##` headings only.** S2 excludes verbatim quotes (`:73-75`); the five report lines stay excluded and the block's bold lines count as reply lines, 9 → 10, under the 40 cap. | ✅ verified |
| DEP-03 | Manifest hashes. `.agents-sync-manifest.json` is **gitignored** (`.gitignore:4`), so no hash enters a commit. It holds **no key** for `instructions/communication.instructions.md` (22 `instructions/*` keys, none matching), so there is no recorded hash to update; `isUntouched` returns false for a missing hash (`scripts/sync.js:495-497`) and the copy pass skips the file with a warning — confirmed by `npm run sync -- --dry-run` in this repo. Consumers get the new hash automatically on their next `npm run sync` / `npx ai-workflow-setup`, because their recorded hash still matches their untouched copy. **Instruction: do not edit the manifest, and do not run `npm run sync -- --force` here** — in the template repo the source and target `.agents/` are the same tree. | ✅ verified |
| DEP-04 | `## Exemptions` (`:273-292`) and `### Variant assignment` (`:145-176`) need no touch. Exemption 2 covers relayed text, and the new line is orchestrator-authored, so nothing is redefined; no variant is added or renamed, so the 15-file mapping is untouched. | ✅ verified |

## Files

| ID | File | Change |
|----|------|--------|
| FILE-01 | `.agents/instructions/communication.instructions.md` | T1 — seven text edits inside `## Orchestrator Normalization Block` (`:380-430`). No heading added or removed. |
| FILE-02 | `AGENTS.md` | T2 — one new `## Reading a Confirmation Gate` section between `## Core Workflow` and `## Instructions Reference` (inserted at line 23). |
| FILE-03 | `.opencode/agents/orchestrator/orchestrator.md` | T3 — `:248` drops the numeral. |
| FILE-04 | `.opencode/agents/orchestrator/feature-pipeline.md` | T3 — `:209` drops the numeral. |
| FILE-05 | `.opencode/agents/orchestrator/tdd-orchestrator.md` | T3 — `:230`, `:287`, `:343`, `:442` drop the numeral. |
| FILE-06 | `tests/spec-orchestrator-r2-contract.test.js` | T4 — two assertions plus a title rename in the test at `:687-706`. |
| FILE-07 | `.agents-sync-manifest.json` | **Not edited** (DEP-03). Listed so its absence from the diff is deliberate, not an oversight. |

## Testing

| ID | Check | Command | Before → pass |
|----|-------|---------|----------------|
| TEST-01 | The plain-terms label exists once, in the fence | `grep -c '\*\*In plain terms:\*\*' .agents/instructions/communication.instructions.md` | `0 → 1` (CON-02) |
| TEST-02 | No new heading | `grep -c '^## ' .agents/instructions/communication.instructions.md` | `8 → 8` (CON-01) |
| TEST-03 | Old counts gone except T1.3's retained clause | `grep -Eic 'four bold\|nine of the forty\|four lines plus' .agents/instructions/communication.instructions.md` | `4 → 1` — T1.3 deliberately keeps "The four bold lines that are field readings are derived from it" (one hit, re-wrapped across two source lines so `grep -c 'four bold lines'` stays `0`). The other three old counts at `:389`, `:412`, `:413` must be gone; `tests/spec-orchestrator-r2-contract.test.js` is the binding check. |
| TEST-04 | Specs no longer carry the count | `grep -rn 'four lines plus' .opencode/agents/` | `6 hits →` no output (T3) |
| TEST-05 | Verbatim guarantee intact | `grep -c 'no re-authoring, no paraphrase' .agents/instructions/communication.instructions.md` and `grep -c 'Exemption 2 still governs'` | `1 → 1` each (REQ-02) |
| TEST-06 | The new line is bounded as written | `grep -n 'capped at two' .agents/instructions/communication.instructions.md` | `0 → 1 hit`, inside the new bullet (REQ-03/04) |
| TEST-07 | Preference ships | `grep -n 'Reading a Confirmation Gate' AGENTS.md` and `git diff --stat AGENTS.md` | `0 → 1 hit`; `1 +` / `0 -`; AGENTS.md `## ` count `10 → 11` |
| TEST-08 | Contract test green, and discriminating | `npx vitest run tests/spec-orchestrator-r2-contract.test.js` | all pass; then delete the inserted fence line and confirm exactly the new assertion fails, then restore |
| TEST-09 | No regression | `npm run test:unit` | the full suite passes at the same file/test count as before the change |
| TEST-10 | Repo smoke | `npx playwright test tests/ai-workflow.spec.ts` | pass (AGENTS.md still present and parseable) |

TEST-08's second half is the point of T4: a test that passes with and without the new line
proves nothing about it.

## Risks & Assumptions

| ID | Kind | Statement | Mitigation |
|----|------|-----------|------------|
| RISK-01 | Risk | A `##` section added to `communication.instructions.md` instead of an in-place amendment breaks the eight-heading contract test (`:672-684`). | CON-01 forbids it; TEST-02 catches it. The natural way to want to write this change *is* a new section — that is why it is a named constraint, not a note. |
| RISK-02 | Risk | Restating a bolded label in the new prose (`**Bottom line:**`, say) breaks the once-each assertion (`:687-696`). | CON-02: prose names the line in words; TEST-01 and TEST-05 check the literal counts. |
| RISK-03 | Risk | The gloss becomes a second place facts are asserted, and can be wrong. | Bounded by REQ-03/04 (≤2 sentences, no path, no finding, no new fact) and decided by REQ-05 (report wins). This is the accepted cost of the containment route; the alternative (ALT-02) moves the same risk into the report itself, where nothing compares it to a source. |
| RISK-04 | Risk | A consumer whose manifest has no hash for this file is skipped by sync (true on this machine — DEP-03) and never receives the change. | Fresh installs get the file whole; an existing consumer short of the update can pass `--force`. Flag it in the release note rather than changing sync, which is out of scope here. |
| RISK-05 | Risk | Drop the line budget check and the gate creeps toward the 40-line cap. | Uncut gate is now 10 lines and a `CAPPED:` gate 11 (`:407-413`); documented as a number in T1.4 rather than left implicit. |
| ASSUMPTION-01 | Assumption | The orchestrator writes the gloss from the captured lines only. | Stated by the existing capture rule (`orchestrator.md:245`, "Do not re-read the body") and restated by T1.3; no new read is introduced. |
| ASSUMPTION-02 | Assumption | No other shipped file carries a copy of the block. | Verified by DEP-01's grep; if a copy is later added, T1's four count sentences become three copies to keep — which is what `:370-372` warns against. |

## Related Specifications

- `.agents/instructions/communication.instructions.md` — `## Orchestrator Normalization Block` (`:368-430`), the single copy this plan amends; `### Exemptions` (`:273-292`) and the S1–S4 spot-check (`:65-95`) are the checks it must not break.
- `.agents/config/step-report.md` — the five-line report and its capture caps; unchanged by this plan.
- `plan/process-communication-standard-v1.md` — the standard this change extends; its rules (fixed envelope, byte-for-byte relay, cost and risk stated) are preserved, not relaxed.
- `plan/refactor-orchestrator-token-cost-v1.md` — introduced the gate block and the five-line relay (L3); this plan adds one line to that block and leaves the token argument intact.
- `.opencode/agents/reviewer.md`, `### Communication standard check` — consumes S1–S4; verified unaffected (DEP-02).
