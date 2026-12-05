# Contributing

Thanks for improving `@abarcenas/ai-workflow-template`. This package is a
scaffold/CLI, not a runtime library — please keep that shape in mind when
proposing changes.

## Development

```bash
npm install
npm run test:unit
npm test
```

## Releasing

Releases happen on merge. When a PR lands on `main`,
`.github/workflows/npm-publish.yml` publishes the version currently in
`package.json`, with a provenance attestation attached. The attestation is
generated automatically by npm's trusted publishing; the workflow no longer
passes a `--provenance` flag.

`package.json` is bumped locally by the Husky pre-commit hook
(`scripts/bump-version.js`), which raises the minor version on every commit. So
whatever version is in `package.json` at merge time is the version that ships.
For commits that are not releases — CI tweaks, docs-only changes — hold the
version still with `SKIP_BUMP=1`:

```bash
SKIP_BUMP=1 git commit -m "docs: ..."
```

### Authentication

The workflow authenticates to the registry with OIDC, not a secret. It needs
`id-token: write` permission and a GitHub-hosted runner; npm exchanges the
runner's short-lived identity token for publish rights. There is no
`NPM_TOKEN`. The previous `NPM_TOKEN` secret is retired and is no longer read
by the workflow — deleting it is safe, but it grants nothing if left behind.

Trusted publishing requires a recent toolchain. The floor is npm **11.5.1** and
Node **22.14.0**; the workflow installs `npm@^11.5.1` on Node 22 and asserts
both versions before the publish guard, so a lowered floor fails loudly instead
of silently falling back to a stale npm.

### First-publish validation

The package's trusted-publisher config on npmjs.com must complete a successful
publish within **2 days** of being created. If the window lapses before a
successful run, the configuration expires and must be deleted and recreated —
trusted-publisher connections cannot be edited in place. Every field is
case-sensitive, including the `.yml` extension on the workflow filename, the
repository name, and the workflow name.

### Retrying a failed run

To retry a run that failed after the merge (transient registry error), dispatch
against `main`. There are no inputs — the version always comes from
`package.json`:

```bash
gh workflow run npm-publish.yml --ref main
```

Manual dispatch is rejected on any other ref, and the run must invoke
`npm-publish.yml` directly. Dispatching through a wrapper workflow would
validate the wrapper's filename against the trusted-publisher config, not the
publish workflow's, and the OIDC exchange would fail authentication.

`v*` tags are **not** a release mechanism any more; pushing one triggers
nothing. A version that is already on the registry fails the run by design
rather than silently republishing or skipping, so bump `package.json` instead of
re-running against the same version.

### Why a local publish fails

`package.json` sets `publishConfig.provenance: true`, so a local `npm publish`
is intentionally impossible. There are two independent reasons: provenance needs
the OIDC/Sigstore identity that only a GitHub-hosted runner can mint, and there
is no stored credential on a developer machine for npm to use.

### Emergency escape hatch

If Actions is unavailable and a release truly cannot wait:

```bash
npm publish --no-provenance --access public
```

This still works, but only while two conditions hold: a granular access token
with 2FA bypass exists, and token publishing is still permitted on the package.
Once "disallow tokens" is enabled, the hatch is gone — that is a deliberate
trade-off, and the recovery path is to re-enable token publishing temporarily,
publish, then disable it again. A release made this way ships without an
attestation, and any later publish of the same version — including the normal
run after a merge — fails because the version is already on the registry.

### Post-migration hardening

After the first successful OIDC publish, harden the account and package:

1. Require 2FA for publishing.
2. Enable "disallow tokens" for the package.
3. Revoke the old granular tokens.

Do this only once you no longer want the token rollback path above; enabling
"disallow tokens" removes the escape hatch until it is turned back on.

### Stage vs. direct publishing

This package publishes directly: the workflow runs `npm publish`, and the
version goes live on success. Staged publishing (`npm stage publish` followed by
a maintainer approval in the npm UI) is the stricter alternative — it holds each
release for review before it becomes installable. Adopting it means changing the
publish command in the workflow and adding the approve step to the release
process. It is not adopted here; this is a deliberate product decision, not an
oversight.

After 2.0.0 ships, deprecate the last pre-2.0.0 release so existing consumers
see the migration note:

```bash
npm deprecate @abarcenas/ai-workflow-template@1.49.0 "2.0.0 removed postinstall; run npx ai-workflow-setup after upgrading"
```

## Packaging rules

Never add AGENTS.project.md or opencode.json to files: both are scaffolded create-if-absent at the consumer root and must not ship from the package.

Additional notes:

- `main`, `exports`, and `types` are intentionally absent. The package exposes
  exactly one entry point: the `ai-workflow-setup` bin.
- `scripts/.npmignore` keeps `*.test.*` and `*.spec.*` files out of the
  tarball even though `scripts/` is in the `files` allowlist; do not move tests
  outside `scripts/` without updating that file.
- `CONTRIBUTING.md` is not shipped, so maintainer notes belong here rather than
  in a `"//"` key in `package.json`.
