// ═════════════════════════════════════════════════════════════════════════════
// sync-unit.test.js — In-process unit tests for scripts/sync.js
// ═════════════════════════════════════════════════════════════════════════════
//
// The spawn-based suite (sync.test.js) exercises the CLI end-to-end but v8
// cannot instrument child processes. These tests import the module directly and
// call runSync() with explicit package/consumer roots backed by temp dirs, so
// every branch below is measured in the test process.
// ═════════════════════════════════════════════════════════════════════════════

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { spawnSync } from 'child_process'
import { createHash } from 'crypto'
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'fs'
import { dirname, join, resolve } from 'path'
import { tmpdir } from 'os'
import { fileURLToPath } from 'url'

import {
  agentInstructionsStubs,
  collectFiles,
  createSyncContext,
  hashFile,
  isEntryPoint,
  isPathInside,
  isRegularFile,
  isUntouched,
  memoryBankStubs,
  missingPrettierIgnorePatterns,
  parseArgs,
  parsePrettierIgnoreRules,
  projectOwnedPaths,
  projectOwnedStubs,
  projectOwnedAgentStubs,
  readManifest,
  requiredPrettierIgnorePatterns,
  resolvePruneEntry,
  rootFiles,
  runSync,
  scriptsToSync,
  writeManifest,
} from './sync.js'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
// npm ships as npm.cmd on Windows; spawnSync does not resolve .cmd shims.
const NPM_BIN = process.platform === 'win32' ? 'npm.cmd' : 'npm'

const tempDirs = []

function createTempDir() {
  const dir = mkdtempSync(join(tmpdir(), 'sync-unit-'))
  tempDirs.push(dir)
  return dir
}

function writeFixtureFile(baseDir, relativePath, contents) {
  const filePath = join(baseDir, relativePath)
  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, contents)
  return filePath
}

function sha256(contents) {
  return createHash('sha256').update(contents).digest('hex')
}

function readConsumerManifest(consumerDir) {
  return JSON.parse(
    readFileSync(join(consumerDir, '.agents-sync-manifest.json'), 'utf8'),
  )
}

function outputOf(spy) {
  return spy.mock.calls.map((call) => call.join(' ')).join('\n')
}

// Builds a throwaway "published package" with its own .agents/.opencode/scripts
// and root files. Omitted sections are not created at all, which lets tests hit
// the "source directory/file missing" branches.
function createPackage({
  agents,
  opencode,
  scripts,
  root,
  mcpExample,
} = {}) {
  const packageRoot = createTempDir()
  writeFileSync(join(packageRoot, 'package.json'), '{ "type": "module" }\n')

  if (agents) {
    mkdirSync(join(packageRoot, '.agents'), { recursive: true })
    for (const [relativePath, contents] of Object.entries(agents)) {
      writeFixtureFile(packageRoot, join('.agents', relativePath), contents)
    }
  }

  if (opencode) {
    mkdirSync(join(packageRoot, '.opencode'), { recursive: true })
    for (const [relativePath, contents] of Object.entries(opencode)) {
      writeFixtureFile(packageRoot, join('.opencode', relativePath), contents)
    }
  }

  if (scripts) {
    mkdirSync(join(packageRoot, 'scripts'), { recursive: true })
    for (const [relativePath, contents] of Object.entries(scripts)) {
      writeFixtureFile(packageRoot, join('scripts', relativePath), contents)
    }
  }

  if (root) {
    for (const [relativePath, contents] of Object.entries(root)) {
      writeFixtureFile(packageRoot, relativePath, contents)
    }
  }

  if (mcpExample !== undefined) {
    writeFixtureFile(packageRoot, 'opencode.mcp.example.json', mcpExample)
  }

  return packageRoot
}

let warnSpy
let errorSpy
let logSpy

beforeEach(() => {
  warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
  errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
  logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop(), { recursive: true, force: true })
  }
})

// ── Argument parsing ─────────────────────────────────────────────────────────

describe('parseArgs', () => {
  it('defaults every flag to false for an empty argv', () => {
    expect(parseArgs([], {})).toEqual({
      forceOverwrite: false,
      dryRun: false,
      prune: false,
      isVerbose: false,
    })
  })

  it('uses an empty argv when none is supplied', () => {
    expect(parseArgs(undefined, {})).toMatchObject({
      forceOverwrite: false,
      dryRun: false,
      prune: false,
    })
  })

  it('recognises --force, --dry-run and --prune individually', () => {
    expect(parseArgs(['--force'], {}).forceOverwrite).toBe(true)
    expect(parseArgs(['--dry-run'], {}).dryRun).toBe(true)
    expect(parseArgs(['--prune'], {}).prune).toBe(true)
  })

  it('recognises any combination of flags', () => {
    expect(parseArgs(['--force', '--prune', '--dry-run'], {})).toMatchObject({
      forceOverwrite: true,
      dryRun: true,
      prune: true,
    })
  })

  it('ignores unknown flags and positional arguments', () => {
    expect(parseArgs(['--unknown', 'positional', '--forc'], {})).toMatchObject({
      forceOverwrite: false,
      dryRun: false,
      prune: false,
    })
  })

  it('enables verbose output only when AI_WORKFLOW_VERBOSE is "1"', () => {
    expect(parseArgs([], { AI_WORKFLOW_VERBOSE: '1' }).isVerbose).toBe(true)
    expect(parseArgs([], { AI_WORKFLOW_VERBOSE: '0' }).isVerbose).toBe(false)
    expect(parseArgs([], {}).isVerbose).toBe(false)
  })

  it('reads process.env by default', () => {
    const previous = process.env.AI_WORKFLOW_VERBOSE
    process.env.AI_WORKFLOW_VERBOSE = '1'
    try {
      expect(parseArgs([]).isVerbose).toBe(true)
    } finally {
      if (previous === undefined) {
        delete process.env.AI_WORKFLOW_VERBOSE
      } else {
        process.env.AI_WORKFLOW_VERBOSE = previous
      }
    }
  })
})

// ── Context resolution ───────────────────────────────────────────────────────

describe('createSyncContext', () => {
  it('resolves explicit package and consumer roots', () => {
    const packageRoot = createTempDir()
    const consumerRoot = createTempDir()

    const context = createSyncContext({
      packageRoot,
      consumerRoot,
      argv: ['--force', '--prune'],
      env: {},
    })

    expect(context.packageRoot).toBe(packageRoot)
    expect(context.consumerRoot).toBe(consumerRoot)
    expect(context.sourceAgentsDir).toBe(join(packageRoot, '.agents'))
    expect(context.targetAgentsDir).toBe(join(consumerRoot, '.agents'))
    expect(context.sourceOpenCodeDir).toBe(join(packageRoot, '.opencode'))
    expect(context.sourceScriptsDir).toBe(join(packageRoot, 'scripts'))
    expect(context.targetScriptsDir).toBe(join(consumerRoot, 'scripts'))
    expect(context.manifestPath).toBe(
      join(consumerRoot, '.agents-sync-manifest.json'),
    )
    expect(context.forceOverwrite).toBe(true)
    expect(context.prune).toBe(true)
    expect(context.dryRun).toBe(false)
  })

  it('derives the consumer root from INIT_CWD', () => {
    const packageRoot = createTempDir()
    const initCwd = createTempDir()

    const context = createSyncContext({
      packageRoot,
      env: { INIT_CWD: initCwd },
      argv: [],
    })

    expect(context.consumerRoot).toBe(initCwd)
  })

  it('falls back to process.cwd() when INIT_CWD is absent', () => {
    const packageRoot = createTempDir()

    const context = createSyncContext({ packageRoot, env: {}, argv: [] })

    expect(context.consumerRoot).toBe(process.cwd())
  })

  it('derives the package root from the module location by default', () => {
    const consumerRoot = createTempDir()

    const context = createSyncContext({ consumerRoot, env: {}, argv: [] })

    expect(context.packageRoot).toBe(resolveRepoRoot())
    expect(context.sourceAgentsDir).toBe(join(resolveRepoRoot(), '.agents'))
  })

  it('accepts an explicit manifest path', () => {
    const consumerRoot = createTempDir()
    const manifestPath = join(consumerRoot, 'nested', 'custom-manifest.json')

    const context = createSyncContext({
      packageRoot: createTempDir(),
      consumerRoot,
      manifestPath,
      env: {},
      argv: [],
    })

    expect(context.manifestPath).toBe(manifestPath)
  })

  it('builds prune channels that match the copy-pass roots', () => {
    const packageRoot = createTempDir()
    const consumerRoot = createTempDir()

    const context = createSyncContext({ packageRoot, consumerRoot })

    expect(context.pruneChannels.agents).toEqual({
      prefix: '',
      packageDir: join(packageRoot, '.agents'),
      consumerDir: join(consumerRoot, '.agents'),
    })
    expect(context.pruneChannels.opencode).toEqual({
      prefix: '__opencode__/',
      packageDir: join(packageRoot, '.opencode'),
      consumerDir: join(consumerRoot, '.opencode'),
    })
    expect(context.pruneChannels.scripts).toEqual({
      prefix: '__scripts__/',
      packageDir: join(packageRoot, 'scripts'),
      consumerDir: join(consumerRoot, 'scripts'),
    })
    expect(context.pruneChannels.root).toEqual({
      prefix: '__root__/',
      packageDir: packageRoot,
      consumerDir: consumerRoot,
    })
  })

  it('falls back to process.argv when argv is omitted', () => {
    const context = createSyncContext({ env: {} })

    expect(typeof context.forceOverwrite).toBe('boolean')
  })
})

function resolveRepoRoot() {
  return process.cwd()
}

// ── Manifest I/O ─────────────────────────────────────────────────────────────

describe('readManifest / writeManifest', () => {
  it('returns an empty manifest when the file is missing', () => {
    const manifestPath = join(createTempDir(), 'missing.json')

    expect(readManifest(manifestPath)).toEqual({ version: 1, files: {} })
  })

  it('returns an empty manifest for malformed JSON', () => {
    const dir = createTempDir()
    const manifestPath = writeFixtureFile(dir, 'manifest.json', '{ not json')

    expect(readManifest(manifestPath)).toEqual({ version: 1, files: {} })
  })

  it('returns an empty manifest for non-object JSON values', () => {
    const dir = createTempDir()

    expect(readManifest(writeFixtureFile(dir, 'null.json', 'null'))).toEqual({
      version: 1,
      files: {},
    })
    expect(readManifest(writeFixtureFile(dir, 'string.json', '"text"'))).toEqual({
      version: 1,
      files: {},
    })
  })

  it('repairs a missing or non-object files map', () => {
    const dir = createTempDir()

    const noFiles = readManifest(
      writeFixtureFile(dir, 'no-files.json', '{"version":1}'),
    )
    expect(noFiles.files).toEqual({})

    const badFiles = readManifest(
      writeFixtureFile(dir, 'bad-files.json', '{"version":1,"files":"nope"}'),
    )
    expect(badFiles.files).toEqual({})

    const arrayManifest = readManifest(
      writeFixtureFile(dir, 'array.json', '[]'),
    )
    expect(arrayManifest.files).toEqual({})
  })

  it('preserves valid manifest contents, including unknown fields', () => {
    const dir = createTempDir()
    const manifest = {
      version: 2,
      extra: true,
      files: { 'skills/a/SKILL.md': 'abc' },
    }
    const manifestPath = writeFixtureFile(
      dir,
      'manifest.json',
      JSON.stringify(manifest),
    )

    expect(readManifest(manifestPath)).toEqual(manifest)
  })

  it('writes pretty-printed JSON with a trailing newline and round-trips', () => {
    const dir = createTempDir()
    const manifestPath = join(dir, '.agents-sync-manifest.json')
    const manifest = { version: 1, files: { 'a.md': sha256('a') } }

    writeManifest(manifestPath, manifest)

    const raw = readFileSync(manifestPath, 'utf8')
    expect(raw.endsWith('\n')).toBe(true)
    expect(raw).toBe(`${JSON.stringify(manifest, null, 2)}\n`)
    expect(readManifest(manifestPath)).toEqual(manifest)
  })
})

// ── Hashing and overwrite decisions ──────────────────────────────────────────

describe('hashFile / isUntouched', () => {
  it('hashes file contents with sha256', () => {
    const dir = createTempDir()
    const filePath = writeFixtureFile(dir, 'file.txt', 'hello\n')

    expect(hashFile(filePath)).toBe(sha256('hello\n'))
    expect(hashFile(filePath)).toMatch(/^[a-f0-9]{64}$/)
  })

  it('decides a copy is safe only when a recorded hash matches the local file', () => {
    expect(isUntouched('abc', 'abc')).toBe(true)
    expect(isUntouched('abc', 'def')).toBe(false)
    expect(isUntouched(null, 'abc')).toBe(false)
    expect(isUntouched(null, null)).toBe(false)
  })
})

// ── File collection ──────────────────────────────────────────────────────────

describe('collectFiles', () => {
  it('collects files recursively and skips directories as entries', () => {
    const dir = createTempDir()
    writeFixtureFile(dir, 'a.md', 'a')
    writeFixtureFile(dir, join('nested', 'b.md'), 'b')
    writeFixtureFile(dir, join('nested', 'deep', 'c.md'), 'c')

    const files = collectFiles(dir).map((filePath) => filePath.slice(dir.length + 1))

    expect(files.sort()).toEqual(['a.md', 'nested/b.md', 'nested/deep/c.md'])
  })

  it('returns an empty list for an empty directory', () => {
    expect(collectFiles(createTempDir())).toEqual([])
  })

  it('skips non-regular entries such as symlinks', () => {
    const dir = createTempDir()
    const target = writeFixtureFile(dir, 'target.md', 'target')
    symlinkSync(target, join(dir, 'link.md'))

    const files = collectFiles(dir)

    expect(files).toContain(target)
    expect(files).not.toContain(join(dir, 'link.md'))
  })
})

// ── Path containment and regular-file checks ─────────────────────────────────

describe('isPathInside', () => {
  it('accepts descendants', () => {
    expect(isPathInside('/base', '/base/child')).toBe(true)
    expect(isPathInside('/base', join('/base', 'a', 'b'))).toBe(true)
  })

  it('rejects the base directory itself', () => {
    expect(isPathInside('/base', '/base')).toBe(false)
  })

  it('rejects the parent directory and any escape', () => {
    expect(isPathInside('/base', '/base/..')).toBe(false)
    expect(isPathInside('/base', '/base/../sibling')).toBe(false)
    expect(isPathInside('/base', '/other/child')).toBe(false)
  })
})

describe('isRegularFile', () => {
  it('returns true for regular files and false for directories', () => {
    const dir = createTempDir()
    const filePath = writeFixtureFile(dir, 'file.md', 'x')

    expect(isRegularFile(filePath)).toBe(true)
    expect(isRegularFile(dir)).toBe(false)
  })

  it('returns false when the path cannot be statted', () => {
    expect(isRegularFile(join(createTempDir(), 'missing.md'))).toBe(false)
  })

  it.skipIf(process.getuid?.() === 0)(
    'returns false for an unreadable parent directory',
    () => {
      const dir = createTempDir()
      writeFixtureFile(dir, 'locked/file.md', 'x')
      chmodSync(join(dir, 'locked'), 0o000)

      try {
        expect(isRegularFile(join(dir, 'locked', 'file.md'))).toBe(false)
      } finally {
        chmodSync(join(dir, 'locked'), 0o755)
      }
    },
  )
})

// ── Entry-point detection ────────────────────────────────────────────────────

describe('isEntryPoint', () => {
  const modulePath = new URL('./sync.js', import.meta.url)

  it('returns false when process.argv[1] is missing', () => {
    // Passing '' (rather than undefined, which triggers the default parameter)
    // exercises the falsy-argv guard while also exercising the default moduleUrl.
    expect(isEntryPoint(undefined, '')).toBe(false)
  })

  it('returns true when argv points at this module', () => {
    expect(isEntryPoint(modulePath.href, fileURLToPath(modulePath))).toBe(true)
  })

  it('returns true across symlinked paths', () => {
    const dir = createTempDir()
    const linkPath = join(dir, 'sync-link.js')
    symlinkSync(fileURLToPath(modulePath), linkPath)

    expect(isEntryPoint(modulePath.href, linkPath)).toBe(true)
  })

  it('returns false for a different existing file', () => {
    const other = writeFixtureFile(createTempDir(), 'other.js', '')

    expect(isEntryPoint(modulePath.href, other)).toBe(false)
  })

  it('returns false when argv points at a path that does not exist', () => {
    expect(
      isEntryPoint(modulePath.href, join(createTempDir(), 'nope.js')),
    ).toBe(false)
  })

  it('runs one sync pass when Node executes the module as the entry point', async () => {
    const consumerRoot = createTempDir()
    const syncPath = fileURLToPath(new URL('./sync.js', import.meta.url))
    const originalArgv1 = process.argv[1]
    const originalInitCwd = process.env.INIT_CWD

    process.argv[1] = syncPath
    process.env.INIT_CWD = consumerRoot
    try {
      // A query string busts the module cache so the entry-point guard evaluates
      // with argv[1] pointing at sync.js — exactly what `node scripts/sync.js` does.
      await import('./sync.js?entry-point-test')
    } finally {
      process.argv[1] = originalArgv1
      if (originalInitCwd === undefined) {
        delete process.env.INIT_CWD
      } else {
        process.env.INIT_CWD = originalInitCwd
      }
    }

    const manifest = readConsumerManifest(consumerRoot)
    expect(Object.keys(manifest.files).length).toBeGreaterThan(0)
    expect(existsSync(join(consumerRoot, 'AGENTS.md'))).toBe(true)
  })
})

// ── Prune entry resolution (channel + path table) ────────────────────────────

describe('resolvePruneEntry', () => {
  function context() {
    return createSyncContext({
      packageRoot: createTempDir(),
      consumerRoot: createTempDir(),
    })
  }

  it('resolves an untagged manifest key through the .agents channel', () => {
    const ctx = context()

    const entry = resolvePruneEntry('skills/alpha/SKILL.md', ctx)

    expect(entry.packagePaths).toEqual([
      join(ctx.sourceAgentsDir, 'skills/alpha/SKILL.md'),
    ])
    expect(entry.consumerPath).toBe(
      join(ctx.targetAgentsDir, 'skills/alpha/SKILL.md'),
    )
  })

  it.each([
    ['__opencode__/agents/coder.md', 'opencode', 'agents/coder.md'],
    ['__scripts__/memory-cli.js', 'scripts', 'memory-cli.js'],
    ['__root__/AGENTS.md', 'root', 'AGENTS.md'],
  ])('resolves %s through the %s channel', (key, channel, relativePath) => {
    const ctx = context()

    const entry = resolvePruneEntry(key, ctx)

    expect(entry.packagePaths[0]).toBe(
      join(ctx.pruneChannels[channel].packageDir, relativePath),
    )
    expect(entry.consumerPath).toBe(
      join(ctx.pruneChannels[channel].consumerDir, relativePath),
    )
  })

  it('never resolves project-owned files as prune entries', () => {
    const ctx = context()

    for (const key of [
      '__root__/AGENTS.project.md',
      '__root__/opencode.json',
      '__root__/.prettierignore',
      '__root__/.agents-sync-ignore',
      'instructions/learned-knowledge.instructions.md',
      'config/quality-gates.md',
      '__project__/AGENTS.project.md',
      '__project__/.prettierignore',
    ]) {
      expect(resolvePruneEntry(key, ctx), key).toBeNull()
    }
  })

  it('resolves the managed .opencode model map as a prune entry', () => {
    const ctx = context()

    const entry = resolvePruneEntry('__opencode__/opencode.json', ctx)

    // The copy pass ships and hash-tracks this file, so prune must see it too.
    expect(entry).not.toBeNull()
    expect(entry.packagePaths).toEqual([
      join(ctx.pruneChannels.opencode.packageDir, 'opencode.json'),
    ])
    expect(entry.consumerPath).toBe(
      join(ctx.pruneChannels.opencode.consumerDir, 'opencode.json'),
    )
  })

  it('keeps opencode.json project-owned outside the .opencode channel', () => {
    const ctx = context()

    // The managed exemption is channel-scoped: the ROOT, scaffold-only, scripts
    // and .agents keys that happen to be named opencode.json all stay null, as
    // does the project-owned AGENTS.project.md that shares the .opencode channel.
    for (const key of [
      '__root__/opencode.json',
      '__project__/opencode.json',
      '__scripts__/opencode.json',
      'opencode.json',
      '__opencode__/AGENTS.project.md',
    ]) {
      expect(resolvePruneEntry(key, ctx), key).toBeNull()
    }
  })

  it.each([
    ['unknown internal namespace', '__future__/thing.md'],
    ['scaffold-only project namespace', '__project__/AGENTS.project.md'],
    ['scaffold-only memory-bank namespace', '__memory-bank__/projectbrief.md'],
    ['scaffold-only instructions namespace', '__agents-instructions__/x.md'],
    ['excluded learned-knowledge file', 'instructions/learned-knowledge.instructions.md'],
    ['project-owned root AGENTS.project.md', '__root__/AGENTS.project.md'],
    ['project-owned root opencode.json', '__root__/opencode.json'],
    ['project-owned root .prettierignore', '__root__/.prettierignore'],
    ['project-owned root .agents-sync-ignore', '__root__/.agents-sync-ignore'],
    ['excluded opencode node_modules path', '__opencode__/node_modules/dep.js'],
    ['excluded opencode package.json', '__opencode__/package.json'],
    ['empty opencode key', '__opencode__/'],
    ['empty scripts key', '__scripts__/'],
    ['empty root key', '__root__/'],
    ['empty agents key', ''],
    ['parent-directory escape', '..'],
    ['sibling-directory escape', '../escape.txt'],
    ['self-referential key', './.'],
  ])('returns null for %s', (_label, key) => {
    expect(resolvePruneEntry(key, context())).toBeNull()
  })
})

// ── Copy passes ──────────────────────────────────────────────────────────────

const AGENTS_FILES = {
  'instructions/typescript.md': 'typescript instructions\n',
  'instructions/learned-knowledge.instructions.md': 'package copy must not win\n',
  'skills/alpha/SKILL.md': 'alpha skill\n',
}
const OPENCODE_FILES = {
  'agents/coder.md': 'coder agent\n',
  // The managed central agent model map. It ships from the package, unlike the
  // project-owned ROOT opencode.json, which is only ever scaffolded.
  'opencode.json':
    '{\n  "agents": {\n    "coder": { "model": "deepseek/deepseek-flash" }\n  }\n}\n',
  'node_modules/dep/index.js': 'dependency\n',
  'nested/node_modules/keep.js': 'nested kept\n',
  'package.json': '{"name":"pkg"}\n',
  '.gitignore': 'ignored\n',
  'skills/beta/SKILL.md': 'beta skill\n',
}
const SCRIPT_FILES = {
  'memory-cli.js': '// memory cli\n',
  'mcp/playwright-mcp-launcher.js': '// launcher\n',
}
const ROOT_FILE_CONTENTS = {
  'AGENTS.md': '# package agents\n',
  'skills-lock.json': '{ "skills": [] }\n',
}
const MCP_EXAMPLE = '{\n  "mcp": {}\n}\n'

function createCopyFixture() {
  const packageRoot = createPackage({
    agents: AGENTS_FILES,
    opencode: OPENCODE_FILES,
    scripts: SCRIPT_FILES,
    root: ROOT_FILE_CONTENTS,
    mcpExample: MCP_EXAMPLE,
  })

  return { packageRoot, consumerRoot: createTempDir() }
}

describe('runSync copy passes', () => {
  it('copies .agents, .opencode, scripts and root files and scaffolds stubs', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.exitCode).toBe(0)
    // 4 .opencode files (including the managed opencode.json), 2 .agents files,
    // 2 scripts and 2 root files.
    expect(result.copied).toBe(10)
    expect(result.added).toBe(10)
    expect(result.scaffolded).toBe(10)
    expect(result.skipped).toBe(0)
    expect(errorSpy).not.toHaveBeenCalled()

    // .agents copies the regular file and skips the excluded learned-knowledge path.
    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'skills', 'alpha', 'SKILL.md'),
        'utf8',
      ),
    ).toBe(AGENTS_FILES['skills/alpha/SKILL.md'])
    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'instructions', 'typescript.md'),
        'utf8',
      ),
    ).toBe(AGENTS_FILES['instructions/typescript.md'])
    expect(
      readFileSync(
        join(
          consumerRoot,
          '.agents',
          'instructions',
          'learned-knowledge.instructions.md',
        ),
        'utf8',
      ),
    ).toBe(agentInstructionsStubs['learned-knowledge.instructions.md'])

    // .opencode copies regular files but not excluded paths or top-level node_modules.
    expect(
      readFileSync(join(consumerRoot, '.opencode', 'agents', 'coder.md'), 'utf8'),
    ).toBe(OPENCODE_FILES['agents/coder.md'])
    expect(
      readFileSync(
        join(consumerRoot, '.opencode', 'skills', 'beta', 'SKILL.md'),
        'utf8',
      ),
    ).toBe(OPENCODE_FILES['skills/beta/SKILL.md'])
    expect(
      readFileSync(
        join(consumerRoot, '.opencode', 'nested', 'node_modules', 'keep.js'),
        'utf8',
      ),
    ).toBe(OPENCODE_FILES['nested/node_modules/keep.js'])
    expect(existsSync(join(consumerRoot, '.opencode', 'node_modules'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.opencode', 'package.json'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.opencode', '.gitignore'))).toBe(false)

    // scripts are copied from the allow-list only.
    expect(
      readFileSync(join(consumerRoot, 'scripts', 'memory-cli.js'), 'utf8'),
    ).toBe(SCRIPT_FILES['memory-cli.js'])
    expect(
      readFileSync(
        join(consumerRoot, 'scripts', 'mcp', 'playwright-mcp-launcher.js'),
        'utf8',
      ),
    ).toBe(SCRIPT_FILES['mcp/playwright-mcp-launcher.js'])
    expect(existsSync(join(consumerRoot, 'scripts', 'memory-index.js'))).toBe(false)

    // root files, with opencode.json scaffolded from the example.
    for (const [fileName, contents] of Object.entries(ROOT_FILE_CONTENTS)) {
      expect(readFileSync(join(consumerRoot, fileName), 'utf8')).toBe(contents)
    }
    expect(readFileSync(join(consumerRoot, 'opencode.json'), 'utf8')).toBe(
      MCP_EXAMPLE,
    )

    // memory-bank stubs.
    for (const fileName of Object.keys(memoryBankStubs)) {
      expect(existsSync(join(consumerRoot, 'memory-bank', fileName))).toBe(true)
    }

    // Manifest tracks every channel, including scaffolds.
    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.version).toBe(1)
    expect(manifest.files['skills/alpha/SKILL.md']).toBe(
      sha256(AGENTS_FILES['skills/alpha/SKILL.md']),
    )
    expect(manifest.files['instructions/typescript.md']).toBe(
      sha256(AGENTS_FILES['instructions/typescript.md']),
    )
    expect(manifest.files['instructions/learned-knowledge.instructions.md']).toBeUndefined()
    expect(manifest.files['__opencode__/agents/coder.md']).toBe(
      sha256(OPENCODE_FILES['agents/coder.md']),
    )
    expect(manifest.files['__scripts__/memory-cli.js']).toBe(
      sha256(SCRIPT_FILES['memory-cli.js']),
    )
    expect(manifest.files['__root__/AGENTS.md']).toBe(
      sha256(ROOT_FILE_CONTENTS['AGENTS.md']),
    )
    expect(manifest.files['__project__/opencode.json']).toBe(sha256(MCP_EXAMPLE))
    expect(manifest.files['__root__/opencode.json']).toBeUndefined()
    expect(
      manifest.files['__agents-instructions__/learned-knowledge.instructions.md'],
    ).toBe(
      sha256(agentInstructionsStubs['learned-knowledge.instructions.md']),
    )
    expect(manifest.files['__project__/AGENTS.project.md']).toBe(
      sha256(projectOwnedStubs['AGENTS.project.md']),
    )
    expect(manifest.files['__project__/.prettierignore']).toBe(
      sha256(projectOwnedStubs['.prettierignore']),
    )
    expect(manifest.files['__root__/AGENTS.project.md']).toBeUndefined()
    expect(manifest.files['__root__/.prettierignore']).toBeUndefined()
    for (const fileName of Object.keys(memoryBankStubs)) {
      expect(manifest.files[`__memory-bank__/${fileName}`]).toBeDefined()
    }

    expect(readFileSync(join(consumerRoot, '.agents-sync-manifest.json'), 'utf8'))
      .toMatch(/\n$/)
    expect(logSpy.mock.calls.join('\n')).toContain(
      `Synced ${result.copied} files (${result.added} new)`,
    )
    expect(outputOf(logSpy)).toContain(
      'skipped 0 modified files. Mode: safe.',
    )
  })

  it('re-copies untouched files on a second run without warnings', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })
    const second = runSync({ packageRoot, consumerRoot })

    expect(second.copied).toBe(10)
    expect(second.added).toBe(0)
    expect(second.scaffolded).toBe(0)
    expect(second.skipped).toBe(0)
    expect(warnSpy).not.toHaveBeenCalled()
    expect(outputOf(logSpy)).toContain(
      'skipped 0 modified files. Mode: safe.',
    )
  })

  it('skips locally modified files in every channel', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })

    const modified = [
      ['.agents/skills/alpha/SKILL.md', 'agents local'],
      ['.opencode/agents/coder.md', 'opencode local'],
      ['scripts/memory-cli.js', 'scripts local'],
      ['AGENTS.md', 'root local'],
    ]
    for (const [relativePath, contents] of modified) {
      writeFixtureFile(consumerRoot, relativePath, contents)
    }

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.skipped).toBe(4)
    for (const [relativePath, contents] of modified) {
      expect(readFileSync(join(consumerRoot, relativePath), 'utf8')).toBe(
        contents,
      )
    }

    const warnings = outputOf(warnSpy)
    expect(warnings).toContain(
      'Skipped locally modified file: skills/alpha/SKILL.md',
    )
    expect(warnings).toContain(
      'Skipped locally modified opencode file: agents/coder.md',
    )
    expect(warnings).toContain(
      'Skipped locally modified script file: scripts/memory-cli.js',
    )
    expect(warnings).toContain('Skipped locally modified root file: AGENTS.md')
  })

  it('overwrites locally modified files with --force', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })
    writeFixtureFile(consumerRoot, '.agents/skills/alpha/SKILL.md', 'agents local')
    writeFixtureFile(consumerRoot, '.opencode/agents/coder.md', 'opencode local')
    writeFixtureFile(consumerRoot, 'scripts/memory-cli.js', 'scripts local')
    writeFixtureFile(consumerRoot, 'AGENTS.md', 'root local')

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--force'],
      env: {},
    })

    expect(result.skipped).toBe(0)
    expect(warnSpy).not.toHaveBeenCalled()
    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'skills', 'alpha', 'SKILL.md'),
        'utf8',
      ),
    ).toBe(AGENTS_FILES['skills/alpha/SKILL.md'])
    expect(
      readFileSync(join(consumerRoot, '.opencode', 'agents', 'coder.md'), 'utf8'),
    ).toBe(OPENCODE_FILES['agents/coder.md'])
    expect(
      readFileSync(join(consumerRoot, 'scripts', 'memory-cli.js'), 'utf8'),
    ).toBe(SCRIPT_FILES['memory-cli.js'])
    expect(readFileSync(join(consumerRoot, 'AGENTS.md'), 'utf8')).toBe(
      ROOT_FILE_CONTENTS['AGENTS.md'],
    )
    expect(outputOf(logSpy)).toContain('Mode: force.')
  })

  it('never adopts a package-shipped opencode.json: the example scaffold wins', () => {
    const packageRoot = createPackage({
      agents: {},
      root: { 'opencode.json': '{ "mcp": { "from": "package" } }\n' },
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    runSync({ packageRoot, consumerRoot })

    // opencode.json is project-owned, so the root copy pass skips it and the
    // create-if-absent scaffold from the shipped example is what lands.
    expect(readFileSync(join(consumerRoot, 'opencode.json'), 'utf8')).toBe(
      MCP_EXAMPLE,
    )
  })

  it('ships the managed .opencode/opencode.json map without touching the root config', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })

    // The managed map is a template file, so it is copied into .opencode/.
    const managedPath = join(consumerRoot, '.opencode', 'opencode.json')
    expect(existsSync(managedPath)).toBe(true)
    const managed = JSON.parse(readFileSync(managedPath, 'utf8'))
    expect(managed.agents.coder.model).toBe('deepseek/deepseek-flash')

    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.files['__opencode__/opencode.json']).toBe(
      hashFile(managedPath),
    )

    // The ROOT config is project-owned: the managed map must never overwrite
    // it, so it still holds the scaffolded example byte-for-byte.
    expect(readFileSync(join(consumerRoot, 'opencode.json'), 'utf8')).toBe(
      MCP_EXAMPLE,
    )
    expect(manifest.files['__project__/opencode.json']).toBe(sha256(MCP_EXAMPLE))
    expect(manifest.files['__root__/opencode.json']).toBeUndefined()
  })

  it('logs progress details when AI_WORKFLOW_VERBOSE=1', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({
      packageRoot,
      consumerRoot,
      argv: [],
      env: { AI_WORKFLOW_VERBOSE: '1' },
    })

    const errors = outputOf(errorSpy)
    expect(errors).toContain('… syncing: .agents/skills/alpha/SKILL.md')
    expect(errors).toContain('… syncing: .opencode/agents/coder.md')
    expect(errors).toContain('… syncing: scripts/memory-cli.js')
    expect(errors).toContain('… syncing: AGENTS.md')
    expect(errors).toContain('… scaffolding: memory-bank/projectbrief.md')
    expect(errors).toContain(
      '… scaffolding: .agents/instructions/learned-knowledge.instructions.md',
    )
    expect(errors).toContain('… scaffolding: opencode.json from example')

    // A second verbose run covers the overwrite branch logging.
    runSync({
      packageRoot,
      consumerRoot,
      argv: [],
      env: { AI_WORKFLOW_VERBOSE: '1' },
    })
    expect(outputOf(errorSpy)).toContain('… syncing: AGENTS.md')
  })

  it('writes nothing in --dry-run, including scaffold files', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--dry-run'],
      env: {},
    })

    expect(result.copied).toBe(10)
    expect(result.added).toBe(10)
    // Copy passes are suppressed.
    expect(existsSync(join(consumerRoot, '.agents', 'skills', 'alpha', 'SKILL.md'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.opencode', 'agents', 'coder.md'))).toBe(false)
    expect(existsSync(join(consumerRoot, 'scripts', 'memory-cli.js'))).toBe(false)
    expect(existsSync(join(consumerRoot, 'AGENTS.md'))).toBe(false)
    // No manifest is persisted.
    expect(existsSync(join(consumerRoot, '.agents-sync-manifest.json'))).toBe(false)
    // Scaffolding is suppressed too: a dry run creates no files and no parent
    // directories, so "preview without applying" is literally true.
    expect(existsSync(join(consumerRoot, 'memory-bank', 'projectbrief.md'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.agents', 'instructions', 'learned-knowledge.instructions.md'))).toBe(false)
    expect(existsSync(join(consumerRoot, 'opencode.json'))).toBe(false)
    expect(outputOf(logSpy)).toContain('Mode: dry-run.')
  })

  it('does not copy .opencode when the package has no such directory', () => {
    const packageRoot = createPackage({
      agents: { 'skills/alpha/SKILL.md': 'alpha\n' },
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.copied).toBe(1)
    expect(existsSync(join(consumerRoot, '.opencode'))).toBe(false)
  })

  it('warns and returns early when the package has no .agents directory', () => {
    const packageRoot = createPackage({})
    const consumerRoot = createTempDir()

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.exitCode).toBe(0)
    expect(result.copied).toBe(0)
    expect(outputOf(warnSpy)).toContain(
      'No .agents directory found to sync.',
    )
    expect(existsSync(join(consumerRoot, '.agents-sync-manifest.json'))).toBe(false)
  })

  it('creates missing parent directories for nested targets', () => {
    const packageRoot = createPackage({
      agents: { 'deep/nested/tree/SKILL.md': 'deep\n' },
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    runSync({ packageRoot, consumerRoot })

    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'deep', 'nested', 'tree', 'SKILL.md'),
        'utf8',
      ),
    ).toBe('deep\n')
  })
})

// ── Central agent models ─────────────────────────────────────────────────────

const CENTRAL_AGENT_MODEL = 'deepseek/deepseek-flash'

// The literal set of agent IDs OpenCode loads, pinned by hand because the config
// is a committed literal rather than generated. Its real value is the
// coordinated-drift case: an agent file renamed together with its key in both
// maps, which the count check and the derived-vs-keys check below cannot detect.
// For simply adding an agent it is defence-in-depth; those two catch it first.
const EXPECTED_AGENT_IDS = [
  'architect',
  'coder',
  'deployer',
  'designer',
  'e2e-tester',
  'implementer',
  'orchestrator/feature-pipeline',
  'orchestrator/orchestrator',
  'orchestrator/tdd-orchestrator',
  'planner',
  'researcher',
  'reviewer',
  'scope',
  'tracker',
  'unit-tester',
]

function readRepoAgents(fileName) {
  const config = JSON.parse(readFileSync(join(repoRoot, fileName), 'utf8'))
  expect(config).toBeTypeOf('object')
  expect(config.agents).toBeTypeOf('object')
  return config.agents
}

// Discovers the agent IDs OpenCode would load: every *.md directly under
// .opencode/agents/, plus one level down (orchestrator/feature-pipeline.md
// becomes "orchestrator/feature-pipeline").
function discoverAgentIds() {
  const agentsDir = join(repoRoot, '.opencode', 'agents')
  const discovered = []

  for (const entry of readdirSync(agentsDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      discovered.push(entry.name.slice(0, -'.md'.length))
      continue
    }
    if (!entry.isDirectory()) continue

    for (const nested of readdirSync(join(agentsDir, entry.name), {
      withFileTypes: true,
    })) {
      if (nested.isFile() && nested.name.endsWith('.md')) {
        discovered.push(
          `${entry.name}/${nested.name.slice(0, -'.md'.length)}`,
        )
      }
    }
  }

  return discovered
}

describe('central agent models', () => {
  it('keeps the managed map and the shipped example deep-equal', () => {
    const managed = readRepoAgents('.opencode/opencode.json')
    const example = readRepoAgents('opencode.mcp.example.json')

    // A consumer's scaffolded root config is copied from the example, so the
    // two maps must not drift: the example is what a new project receives, the
    // managed file is what an existing project gets on sync.
    expect(managed).toEqual(example)
  })

  it('pins every agent to exactly the central model', () => {
    const managed = readRepoAgents('.opencode/opencode.json')
    const example = readRepoAgents('opencode.mcp.example.json')

    for (const map of [managed, example]) {
      for (const [agentId, entry] of Object.entries(map)) {
        expect(entry, agentId).toEqual({ model: CENTRAL_AGENT_MODEL })
      }
    }
  })

  it('covers every shipped agent definition and nothing else', () => {
    const agents = readRepoAgents('.opencode/opencode.json')
    const discovered = discoverAgentIds()

    expect(discovered).toHaveLength(15)
    expect(new Set(discovered)).toEqual(new Set(Object.keys(agents)))

    // Independent of the derivation above: the literal set pins the exact IDs,
    // nested orchestrator paths included.
    expect(EXPECTED_AGENT_IDS).toHaveLength(15)
    expect(new Set(discovered)).toEqual(new Set(EXPECTED_AGENT_IDS))
    expect(new Set(Object.keys(agents))).toEqual(new Set(EXPECTED_AGENT_IDS))
  })
})

// ── Project-owned files ──────────────────────────────────────────────────────

const PROJECT_OWNED_LOCAL_CONTENT = {
  'AGENTS.project.md': '# Local project rules\n\n- never overwrite this',
  'opencode.json': '{ "local": true }\n',
  '.prettierignore': 'my-build/\n',
  '.agents-sync-ignore': '# local ignore rules\n',
  '.agents/instructions/learned-knowledge.instructions.md': '# Local knowledge\n',
}

const LEGACY_PRETTIER_IGNORE =
  '/dist\n/coverage\n/.nx/cache\n/.nx/workspace-data\n'

const PRETTIER_IGNORE_WARNING =
  '[ai-workflow-template] Existing .prettierignore does not protect managed files; merge the patterns from node_modules/@abarcenas/ai-workflow-template/.prettierignore'

const COMPLETE_PRETTIER_IGNORE = [
  '.agents/',
  '.opencode/',
  'scripts/',
  'AGENTS.md',
  'skills-lock.json',
].join('\n')

// B1 coverage matrix: parent-directory coverage, negation holes, strict
// descendants, comments, inline literals, normalisation and ignore-all forms.
const PRETTIER_IGNORE_MATRIX = [
  ['exact shipped content', projectOwnedStubs['.prettierignore'], false],
  ['parent directories cover descendants', COMPLETE_PRETTIER_IGNORE, false],
  [
    'shipped without AGENTS.md',
    projectOwnedStubs['.prettierignore'].replace('\nAGENTS.md\n', '\n'),
    true,
  ],
  [
    'negation hole below .agents/',
    [
      '.agents/',
      '!.agents/skills/**',
      '.opencode/',
      'scripts/',
      'AGENTS.md',
      'skills-lock.json',
    ].join('\n'),
    true,
  ],
  [
    'later positive restores a negated subtree',
    [
      '.agents/',
      '!.agents/skills/**',
      '.agents/skills/',
      '.opencode/',
      'scripts/',
      'AGENTS.md',
      'skills-lock.json',
    ].join('\n'),
    false,
  ],
  [
    'AGENTS.md/** does not cover the file',
    COMPLETE_PRETTIER_IGNORE.replace('AGENTS.md', 'AGENTS.md/**'),
    true,
  ],
  [
    '.agents without a trailing slash',
    COMPLETE_PRETTIER_IGNORE.replace('.agents/', '.agents'),
    false,
  ],
  [
    'commented-out .agents/',
    COMPLETE_PRETTIER_IGNORE.replace('.agents/', '# .agents/'),
    true,
  ],
  [
    'leading **/ wildcard',
    COMPLETE_PRETTIER_IGNORE.replace('AGENTS.md', '**/AGENTS.md'),
    false,
  ],
  [
    'inline hash is literal',
    COMPLETE_PRETTIER_IGNORE.replace('AGENTS.md', 'AGENTS.md # managed'),
    true,
  ],
  [
    'CRLF and trailing spaces',
    COMPLETE_PRETTIER_IGNORE.split('\n')
      .map((line) => `${line}  `)
      .join('\r\n'),
    false,
  ],
  [
    'leading-slash patterns (including /dist)',
    ['/dist', '/.agents/', '/.opencode/', '/scripts/', '/AGENTS.md', '/skills-lock.json'].join(
      '\n',
    ),
    false,
  ],
  ['* ignores everything', '*', false],
  ['** ignores everything', '**', false],
]

function createProjectOwnedFixture() {
  // The package ships competing copies at the project-owned paths. None may win.
  const packageRoot = createPackage({
    agents: {
      'instructions/learned-knowledge.instructions.md': '# Package knowledge\n',
    },
    root: {
      'AGENTS.project.md': '# Package rules\n',
      'opencode.json': '{ "package": true }\n',
      '.prettierignore': 'package-build/\n',
      '.agents-sync-ignore': '# package ignore\n',
    },
    mcpExample: MCP_EXAMPLE,
  })
  const consumerRoot = createTempDir()

  for (const [relativePath, contents] of Object.entries(
    PROJECT_OWNED_LOCAL_CONTENT,
  )) {
    writeFixtureFile(consumerRoot, relativePath, contents)
  }

  return { packageRoot, consumerRoot }
}

describe('project-owned files', () => {
  it('scaffolds AGENTS.project.md and .prettierignore create-if-absent', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.scaffolded).toBe(10)
    expect(readFileSync(join(consumerRoot, 'AGENTS.project.md'), 'utf8')).toBe(
      projectOwnedStubs['AGENTS.project.md'],
    )
    expect(readFileSync(join(consumerRoot, '.prettierignore'), 'utf8')).toBe(
      projectOwnedStubs['.prettierignore'],
    )

    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.files['__project__/AGENTS.project.md']).toBe(
      sha256(projectOwnedStubs['AGENTS.project.md']),
    )
    expect(manifest.files['__project__/.prettierignore']).toBe(
      sha256(projectOwnedStubs['.prettierignore']),
    )
    // Ownership is reported through __project__, never through a sync channel.
    expect(manifest.files['__root__/AGENTS.project.md']).toBeUndefined()
    expect(manifest.files['__root__/.prettierignore']).toBeUndefined()
  })

  it('does not overwrite existing project-owned files, even with --force', () => {
    const { packageRoot, consumerRoot } = createProjectOwnedFixture()

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--force'],
      env: {},
    })

    expect(result.skipped).toBe(0)
    for (const [relativePath, contents] of Object.entries(
      PROJECT_OWNED_LOCAL_CONTENT,
    )) {
      expect(
        readFileSync(join(consumerRoot, relativePath), 'utf8'),
        relativePath,
      ).toBe(contents)
    }

    const manifest = readConsumerManifest(consumerRoot)
    for (const key of [
      '__root__/AGENTS.project.md',
      '__root__/opencode.json',
      '__root__/.prettierignore',
      '__root__/.agents-sync-ignore',
      '__project__/AGENTS.project.md',
      '__project__/.prettierignore',
      '__project__/opencode.json',
    ]) {
      expect(manifest.files[key], key).toBeUndefined()
    }
  })

  it('preserves a local AGENTS.project.md edit byte-for-byte across a sync', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })
    const localEdit = '# Project rules\n\n- local edit, no trailing newline'
    writeFixtureFile(consumerRoot, 'AGENTS.project.md', localEdit)

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--force'],
      env: {},
    })

    expect(result.skipped).toBe(0)
    expect(readFileSync(join(consumerRoot, 'AGENTS.project.md'), 'utf8')).toBe(
      localEdit,
    )
  })

  it('scaffolds .agents/config/quality-gates.md and keeps a local edit across --force', () => {
    const qualityGates = '---\ntitle: "Quality Gates"\n---\n\n# Package declaration\n'
    const packageRoot = createPackage({
      agents: {
        ...AGENTS_FILES,
        'config/quality-gates.md': qualityGates,
        'config/domain.md': 'package domain\n',
      },
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    runSync({ packageRoot, consumerRoot })

    // A fresh consumer receives the declaration, created from the package copy.
    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'config', 'quality-gates.md'),
        'utf8',
      ),
    ).toBe(qualityGates)
    // The rest of .agents/config/ still syncs normally — only the gate
    // declaration is project-owned.
    expect(
      readFileSync(join(consumerRoot, '.agents', 'config', 'domain.md'), 'utf8'),
    ).toBe('package domain\n')

    const localEdit = '---\ntitle: "Quality Gates"\n---\n\n| G1 | own gate |\n'
    writeFixtureFile(consumerRoot, '.agents/config/quality-gates.md', localEdit)

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--force'],
      env: {},
    })

    expect(result.exitCode).toBe(0)
    expect(result.skipped).toBe(0)
    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'config', 'quality-gates.md'),
        'utf8',
      ),
    ).toBe(localEdit)
  })

  it('never prunes a consumer gate declaration, even when the package stops shipping it', () => {
    const qualityGates = '---\ntitle: "Quality Gates"\n---\n\n# package declaration\n'
    const packageRoot = createPackage({
      agents: { ...AGENTS_FILES, 'config/quality-gates.md': qualityGates },
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    runSync({ packageRoot, consumerRoot })

    const localEdit = '---\ntitle: "Quality Gates"\n---\n\n| G1 | own gate |\n'
    writeFixtureFile(consumerRoot, '.agents/config/quality-gates.md', localEdit)

    // Record the local content as the tracked baseline, so the only thing that
    // keeps the file alive is the project-owned guard — not the
    // locally-modified skip that would protect it anyway.
    const manifestPath = join(consumerRoot, '.agents-sync-manifest.json')
    const manifest = readConsumerManifest(consumerRoot)
    manifest.files['config/quality-gates.md'] = sha256(localEdit)
    writeManifest(manifestPath, manifest)

    // The package no longer ships the declaration. Without the project-owned
    // guard, --prune would treat this as a stale managed file and delete it.
    rmSync(join(packageRoot, '.agents', 'config', 'quality-gates.md'))

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune', '--force'],
      env: {},
    })

    expect(result.pruned).toBe(0)
    expect(
      readFileSync(
        join(consumerRoot, '.agents', 'config', 'quality-gates.md'),
        'utf8',
      ),
    ).toBe(localEdit)
  })

  it('never clobbers an existing consumer .prettierignore', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()
    const localIgnore = 'coverage/\nplaywright-report/\n'
    writeFixtureFile(consumerRoot, '.prettierignore', localIgnore)

    runSync({ packageRoot, consumerRoot })
    runSync({ packageRoot, consumerRoot, argv: ['--force'], env: {} })

    expect(readFileSync(join(consumerRoot, '.prettierignore'), 'utf8')).toBe(
      localIgnore,
    )
    expect(
      readConsumerManifest(consumerRoot).files['__project__/.prettierignore'],
    ).toBeUndefined()
  })

  it('warns once when an existing .prettierignore does not protect managed files', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()
    writeFixtureFile(consumerRoot, '.prettierignore', LEGACY_PRETTIER_IGNORE)

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.scaffolded).toBe(9)
    expect(warnSpy).toHaveBeenCalledTimes(1)
    expect(outputOf(warnSpy)).toBe(PRETTIER_IGNORE_WARNING)
    // Warning only: the consumer file is byte-for-byte unchanged.
    expect(readFileSync(join(consumerRoot, '.prettierignore'), 'utf8')).toBe(
      LEGACY_PRETTIER_IGNORE,
    )
  })

  it.skipIf(process.getuid?.() === 0)(
    'skips the advisory when .prettierignore cannot be read',
    () => {
      const { packageRoot, consumerRoot } = createCopyFixture()
      const ignorePath = writeFixtureFile(
        consumerRoot,
        '.prettierignore',
        LEGACY_PRETTIER_IGNORE,
      )
      chmodSync(ignorePath, 0o000)

      try {
        const result = runSync({ packageRoot, consumerRoot })

        expect(result.exitCode).toBe(0)
        expect(warnSpy).not.toHaveBeenCalled()
        expect(existsSync(join(consumerRoot, '.agents-sync-manifest.json'))).toBe(
          true,
        )
      } finally {
        chmodSync(ignorePath, 0o644)
      }
    },
  )

  it('does not warn when an existing .prettierignore covers managed files', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()
    writeFixtureFile(
      consumerRoot,
      '.prettierignore',
      projectOwnedStubs['.prettierignore'],
    )

    runSync({ packageRoot, consumerRoot })

    expect(warnSpy).not.toHaveBeenCalled()
  })

  it('does not warn when .prettierignore was just scaffolded', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })

    expect(warnSpy).not.toHaveBeenCalled()
    expect(readFileSync(join(consumerRoot, '.prettierignore'), 'utf8')).toBe(
      projectOwnedStubs['.prettierignore'],
    )
  })

  // A dry run reports the files it would scaffold but writes none of them.
  it('does not scaffold missing project-owned files in --dry-run', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--dry-run'],
      env: {},
    })

    // The would-be count is still reported, so the preview is informative.
    expect(result.scaffolded).toBe(10)
    expect(existsSync(join(consumerRoot, 'AGENTS.project.md'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.prettierignore'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.agents-sync-manifest.json'))).toBe(
      false,
    )
  })

  it('does not refresh __project__ hashes after a consumer edit', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()

    runSync({ packageRoot, consumerRoot })
    const originalHash = readConsumerManifest(consumerRoot).files[
      '__project__/AGENTS.project.md'
    ]
    writeFixtureFile(consumerRoot, 'AGENTS.project.md', '# edited locally\n')

    runSync({ packageRoot, consumerRoot, argv: ['--force'], env: {} })

    expect(
      readConsumerManifest(consumerRoot).files['__project__/AGENTS.project.md'],
    ).toBe(originalHash)
  })

  it('does not throw when a project-owned scaffold path is a directory', () => {
    const { packageRoot, consumerRoot } = createCopyFixture()
    mkdirSync(join(consumerRoot, 'AGENTS.project.md'), { recursive: true })
    mkdirSync(join(consumerRoot, '.prettierignore'), { recursive: true })

    const result = runSync({ packageRoot, consumerRoot })

    expect(result.exitCode).toBe(0)
    expect(existsSync(join(consumerRoot, '.agents-sync-manifest.json'))).toBe(
      true,
    )
    expect(warnSpy).not.toHaveBeenCalled()
  })

  it('never prunes any project-owned path, including with --prune', () => {
    const packageRoot = createPackage({ agents: {} })
    const consumerRoot = createTempDir()

    for (const [relativePath, contents] of Object.entries(
      PROJECT_OWNED_LOCAL_CONTENT,
    )) {
      writeFixtureFile(consumerRoot, relativePath, contents)
    }

    const trackedKeys = {
      '__root__/AGENTS.project.md': 'AGENTS.project.md',
      '__root__/opencode.json': 'opencode.json',
      '__root__/.prettierignore': '.prettierignore',
      '__root__/.agents-sync-ignore': '.agents-sync-ignore',
      'instructions/learned-knowledge.instructions.md':
        '.agents/instructions/learned-knowledge.instructions.md',
      '__project__/AGENTS.project.md': 'AGENTS.project.md',
      '__project__/.prettierignore': '.prettierignore',
    }
    writeManifest(
      join(consumerRoot, '.agents-sync-manifest.json'),
      {
        version: 1,
        files: Object.fromEntries(
          Object.entries(trackedKeys).map(([key, relativePath]) => [
            key,
            sha256(PROJECT_OWNED_LOCAL_CONTENT[relativePath]),
          ]),
        ),
      },
    )

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune', '--force'],
      env: {},
    })

    expect(result.pruned).toBe(0)
    for (const [relativePath, contents] of Object.entries(
      PROJECT_OWNED_LOCAL_CONTENT,
    )) {
      expect(
        readFileSync(join(consumerRoot, relativePath), 'utf8'),
        relativePath,
      ).toBe(contents)
    }

    const manifest = readConsumerManifest(consumerRoot)
    for (const key of Object.keys(trackedKeys)) {
      expect(manifest.files, key).toHaveProperty([key])
    }
  })

  it('keeps the shipped .prettierignore covering every managed root file and script', () => {
    const shipped = readFileSync(join(repoRoot, '.prettierignore'), 'utf8')

    expect(shipped).toBe(projectOwnedStubs['.prettierignore'])
    expect(missingPrettierIgnorePatterns(shipped)).toEqual([])

    for (const rootFile of rootFiles) {
      expect(
        missingPrettierIgnorePatterns(shipped, [rootFile]),
        rootFile,
      ).toEqual([])
    }
    for (const script of scriptsToSync) {
      const pattern = `scripts/${script}`
      expect(
        missingPrettierIgnorePatterns(shipped, [pattern]),
        pattern,
      ).toEqual([])
    }
  })

  it.each(PRETTIER_IGNORE_MATRIX)(
    'detects coverage correctly: %s',
    (_label, contents, expectWarning) => {
      const { packageRoot, consumerRoot } = createCopyFixture()
      writeFixtureFile(consumerRoot, '.prettierignore', contents)

      runSync({ packageRoot, consumerRoot })

      expect(
        missingPrettierIgnorePatterns(contents).length > 0,
        'detector result',
      ).toBe(expectWarning)
      if (expectWarning) {
        expect(warnSpy).toHaveBeenCalledTimes(1)
        expect(outputOf(warnSpy)).toBe(PRETTIER_IGNORE_WARNING)
      } else {
        expect(warnSpy).not.toHaveBeenCalled()
      }
    },
  )

  it('parses gitignore comments, negations and escaped markers', () => {
    expect(
      parsePrettierIgnoreRules(
        '# comment\n!AGENTS.md\n\\#literal\n\\!literal\nAGENTS.md # inline\n',
      ),
    ).toEqual([
      { negated: true, pattern: 'AGENTS.md' },
      { negated: false, pattern: '#literal' },
      { negated: false, pattern: '!literal' },
      { negated: false, pattern: 'AGENTS.md # inline' },
    ])
  })

  it('ships an opencode example that loads AGENTS.project.md', () => {
    const example = JSON.parse(
      readFileSync(join(repoRoot, 'opencode.mcp.example.json'), 'utf8'),
    )

    expect(example.instructions).toEqual(['AGENTS.project.md'])
  })

  it('pins the third-party dcp plugin in the shipped example', () => {
    const example = JSON.parse(
      readFileSync(join(repoRoot, 'opencode.mcp.example.json'), 'utf8'),
    )

    // Exact-array equality is deliberate: it fails if the entry is dropped,
    // re-unpinned to @latest, or if a local .opencode/plugins path is added,
    // which would contradict D-7/D-13.
    expect(example.plugins).toEqual(['@tarquinen/opencode-dcp@3.2.0'])
  })

  it('scaffolds opencode.json with the project instructions entry', () => {
    const example = readFileSync(
      join(repoRoot, 'opencode.mcp.example.json'),
      'utf8',
    )
    const packageRoot = createPackage({ agents: {}, mcpExample: example })
    const consumerRoot = createTempDir()

    runSync({ packageRoot, consumerRoot })

    const config = JSON.parse(
      readFileSync(join(consumerRoot, 'opencode.json'), 'utf8'),
    )
    expect(config.instructions).toEqual(['AGENTS.project.md'])
  })

  it('does not ship project-owned files in the npm package', () => {
    const packageManifest = JSON.parse(
      readFileSync(join(repoRoot, 'package.json'), 'utf8'),
    )
    expect(packageManifest.files).not.toContain('AGENTS.project.md')
    expect(packageManifest.files).not.toContain('opencode.json')
    // The managed .opencode map is not the project-owned root config: it ships.
    expect(packageManifest.files).toContain('.opencode/opencode.json')
    expect(packageManifest.files).toContain('.prettierignore')

    // This package is a scaffold, not a library: no dangling entry point and
    // no install-time lifecycle script.
    expect(packageManifest.main).toBeUndefined()
    expect(packageManifest.scripts.postinstall).toBeUndefined()
    expect(packageManifest['//']).toBeUndefined()

    const packed = spawnSync(NPM_BIN, ['pack', '--dry-run', '--json'], {
      cwd: repoRoot,
      encoding: 'utf8',
    })
    expect(packed.status).toBe(0)
    const files = JSON.parse(packed.stdout)[0].files.map((file) => file.path)
    expect(files).toContain('.prettierignore')
    expect(files).toContain('LICENSE')
    expect(files).toContain('.opencode/opencode.json')
    expect(files).not.toContain('AGENTS.project.md')
    expect(files).not.toContain('opencode.json')
    expect(files).not.toContain('CONTRIBUTING.md')
    // Test files are development-only and must not ship in the tarball. Match
    // the whole family vitest can pick up (scripts/**/*.test.{js,ts}), not just
    // the .test.js literal, so a .test.ts test cannot slip past the filter.
    expect(
      files.filter((file) => /\.(test|spec)\.[cm]?[jt]s$/.test(file)),
    ).toEqual([])
  })

  it('ships the setup binary as the package entry point', () => {
    const packageManifest = JSON.parse(
      readFileSync(join(repoRoot, 'package.json'), 'utf8'),
    )
    // main is intentionally gone, so the CLI bin is the only entry point a
    // consumer can execute: it must resolve and it must be in the tarball.
    expect(packageManifest.bin['ai-workflow-setup']).toBe('./bin/setup.js')

    const packed = spawnSync(NPM_BIN, ['pack', '--dry-run', '--json'], {
      cwd: repoRoot,
      encoding: 'utf8',
    })
    expect(packed.status).toBe(0)
    const files = JSON.parse(packed.stdout)[0].files.map((file) => file.path)
    expect(files).toContain('bin/setup.js')
  })

  it('reserves every documented project-owned path', () => {
    for (const relativePath of [
      'AGENTS.project.md',
      'opencode.json',
      '.prettierignore',
      '.agents-sync-ignore',
      'instructions/learned-knowledge.instructions.md',
      'config/quality-gates.md',
    ]) {
      expect(projectOwnedPaths.has(relativePath), relativePath).toBe(true)
    }
  })

  it('scaffolds every project-owned .agents/ stub path', () => {
    expect(projectOwnedAgentStubs).toEqual(['config/quality-gates.md'])
  })
})

// ── Prune decisions ──────────────────────────────────────────────────────────

const PRUNE_CONTENT = {
  agentsShipped: 'shipped skill\n',
  agentsStale: 'stale skill\n',
  agentsModifiedOriginal: 'modified skill v1\n',
  agentsModifiedLocal: 'local edits must survive\n',
  opencodeShipped: 'shipped opencode\n',
  opencodeStale: 'stale opencode\n',
  scriptsShipped: '// memory cli shipped\n',
  scriptsStale: '// old tool\n',
  rootAgents: '# package agents\n',
  mcpExample: '{ "mcp": {} }\n',
  rootStale: 'stale root\n',
  rootModifiedOriginal: 'root original\n',
  rootModifiedLocal: 'root local edits\n',
}

function createPruneFixture() {
  const { agentsShipped, opencodeShipped, scriptsShipped, rootAgents, mcpExample } =
    PRUNE_CONTENT

  const packageRoot = createPackage({
    agents: { 'skills/shipped/SKILL.md': agentsShipped },
    opencode: { 'agents/shipped.md': opencodeShipped },
    scripts: { 'memory-cli.js': scriptsShipped },
    root: { 'AGENTS.md': rootAgents },
    mcpExample,
  })
  const consumerRoot = createTempDir()

  writeFixtureFile(
    consumerRoot,
    '.agents/skills/shipped/SKILL.md',
    agentsShipped,
  )
  writeFixtureFile(consumerRoot, '.agents/skills/stale/SKILL.md', PRUNE_CONTENT.agentsStale)
  writeFixtureFile(
    consumerRoot,
    '.agents/skills/modified/SKILL.md',
    PRUNE_CONTENT.agentsModifiedLocal,
  )
  mkdirSync(join(consumerRoot, '.agents', 'skills', 'dir', 'SKILL.md'), {
    recursive: true,
  })

  writeFixtureFile(
    consumerRoot,
    '.opencode/agents/shipped.md',
    opencodeShipped,
  )
  writeFixtureFile(
    consumerRoot,
    '.opencode/agents/stale.md',
    PRUNE_CONTENT.opencodeStale,
  )
  writeFixtureFile(consumerRoot, '.opencode/node_modules/dep.js', 'dep\n')
  writeFixtureFile(consumerRoot, '.opencode/package.json', '{}\n')

  writeFixtureFile(consumerRoot, 'scripts/memory-cli.js', scriptsShipped)
  writeFixtureFile(consumerRoot, 'scripts/old-tool.js', PRUNE_CONTENT.scriptsStale)

  writeFixtureFile(consumerRoot, 'AGENTS.md', rootAgents)
  writeFixtureFile(consumerRoot, 'opencode.json', mcpExample)
  writeFixtureFile(consumerRoot, 'stale-root.md', PRUNE_CONTENT.rootStale)
  writeFixtureFile(consumerRoot, 'untracked.txt', 'untracked\n')
  writeFixtureFile(consumerRoot, 'empty-hash.txt', 'empty hash\n')
  writeFixtureFile(
    consumerRoot,
    'modified-root.md',
    PRUNE_CONTENT.rootModifiedLocal,
  )

  const manifest = {
    version: 1,
    files: {
      'skills/shipped/SKILL.md': sha256(agentsShipped),
      'skills/stale/SKILL.md': sha256(PRUNE_CONTENT.agentsStale),
      'skills/modified/SKILL.md': sha256(PRUNE_CONTENT.agentsModifiedOriginal),
      'skills/gone/SKILL.md': sha256('gone'),
      'skills/dir/SKILL.md': sha256('directory placeholder'),
      'instructions/learned-knowledge.instructions.md': sha256('excluded'),
      '../escape.txt': sha256('escape'),
      '..': sha256('parent'),
      './.': sha256('self'),
      '': sha256('empty'),
      '__memory-bank__/projectbrief.md': sha256('scaffold'),
      '__agents-instructions__/learned-knowledge.instructions.md': sha256(
        'scaffold',
      ),
      '__future__/thing.md': sha256('future'),
      '__opencode__/agents/shipped.md': sha256(opencodeShipped),
      '__opencode__/agents/stale.md': sha256(PRUNE_CONTENT.opencodeStale),
      '__opencode__/node_modules/dep.js': sha256('dep'),
      '__opencode__/package.json': sha256('pkg'),
      '__opencode__/': sha256('empty'),
      '__opencode__/agents/missing.md': sha256('missing'),
      '__scripts__/memory-cli.js': sha256(scriptsShipped),
      '__scripts__/old-tool.js': sha256(PRUNE_CONTENT.scriptsStale),
      '__scripts__/': sha256('empty'),
      '__root__/AGENTS.md': sha256(rootAgents),
      '__root__/opencode.json': sha256(mcpExample),
      '__root__/stale-root.md': sha256(PRUNE_CONTENT.rootStale),
      '__root__/gone-root.md': sha256('gone'),
      '__root__/untracked.txt': null,
      '__root__/empty-hash.txt': '',
      '__root__/modified-root.md': sha256(PRUNE_CONTENT.rootModifiedOriginal),
    },
  }
  writeFixtureFile(
    consumerRoot,
    '.agents-sync-manifest.json',
    `${JSON.stringify(manifest, null, 2)}\n`,
  )

  return { packageRoot, consumerRoot, manifest }
}

describe('--prune decision matrix', () => {
  it('prunes only unmodified files whose package source is gone', () => {
    const { packageRoot, consumerRoot } = createPruneFixture()

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune'],
      env: {},
    })

    expect(result.pruned).toBe(4)
    expect(result.pruneSkipped).toBe(4)

    // Pruned: agents stale, opencode stale, scripts old-tool, root stale-root.
    for (const relativePath of [
      '.agents/skills/stale/SKILL.md',
      '.opencode/agents/stale.md',
      'scripts/old-tool.js',
      'stale-root.md',
    ]) {
      expect(existsSync(join(consumerRoot, relativePath)), relativePath).toBe(
        false,
      )
    }

    // Kept: package-shipped files, locally modified files, directories.
    for (const relativePath of [
      '.agents/skills/shipped/SKILL.md',
      '.agents/skills/modified/SKILL.md',
      '.opencode/agents/shipped.md',
      'scripts/memory-cli.js',
      'AGENTS.md',
      'opencode.json',
      'modified-root.md',
      'untracked.txt',
      'empty-hash.txt',
    ]) {
      expect(existsSync(join(consumerRoot, relativePath)), relativePath).toBe(
        true,
      )
    }
    expect(
      readFileSync(
        join(consumerRoot, '.agents/skills/modified/SKILL.md'),
        'utf8',
      ),
    ).toBe(PRUNE_CONTENT.agentsModifiedLocal)
    expect(
      readFileSync(join(consumerRoot, 'modified-root.md'), 'utf8'),
    ).toBe(PRUNE_CONTENT.rootModifiedLocal)

    // Directories are never deleted, and an emptied parent is reported.
    expect(existsSync(join(consumerRoot, '.agents/skills/dir/SKILL.md'))).toBe(
      true,
    )
    expect(existsSync(join(consumerRoot, '.agents/skills/stale'))).toBe(true)
    expect(outputOf(logSpy)).toContain(
      'Left empty directory in place: .agents/skills/stale',
    )

    const manifest = readConsumerManifest(consumerRoot)
    // Pruned entries and entries whose consumer copy was already gone are dropped.
    for (const key of [
      'skills/stale/SKILL.md',
      'skills/gone/SKILL.md',
      '__opencode__/agents/stale.md',
      '__opencode__/agents/missing.md',
      '__scripts__/old-tool.js',
      '__root__/stale-root.md',
      '__root__/gone-root.md',
    ]) {
      expect(manifest.files[key], key).toBeUndefined()
    }

    // Everything kept retains its bookkeeping entry, including defensive nulls.
    for (const key of [
      'skills/shipped/SKILL.md',
      'skills/modified/SKILL.md',
      'skills/dir/SKILL.md',
      'instructions/learned-knowledge.instructions.md',
      '../escape.txt',
      '..',
      './.',
      '',
      '__memory-bank__/projectbrief.md',
      '__agents-instructions__/learned-knowledge.instructions.md',
      '__future__/thing.md',
      '__opencode__/agents/shipped.md',
      '__opencode__/node_modules/dep.js',
      '__opencode__/package.json',
      '__opencode__/',
      '__scripts__/memory-cli.js',
      '__scripts__/',
      '__root__/AGENTS.md',
      '__root__/opencode.json',
      '__root__/untracked.txt',
      '__root__/empty-hash.txt',
      '__root__/modified-root.md',
    ]) {
      expect(manifest.files, key).toHaveProperty([key])
    }
    expect(manifest.files['skills/modified/SKILL.md']).toBe(
      sha256(PRUNE_CONTENT.agentsModifiedOriginal),
    )
    expect(manifest.files['__root__/untracked.txt']).toBeNull()
    expect(manifest.files['__root__/empty-hash.txt']).toBe('')

    const warnings = outputOf(warnSpy)
    expect(warnings).toContain(
      'Skipped pruning locally modified file: .agents/skills/modified/SKILL.md',
    )
    expect(warnings).toContain(
      'Skipped pruning locally modified file: modified-root.md',
    )
    expect(warnings).toContain(
      'Skipped pruning untracked file: untracked.txt',
    )
    expect(warnings).toContain(
      'Skipped pruning untracked file: empty-hash.txt',
    )
    expect(outputOf(logSpy)).toContain(
      'Pruned 4 stale file(s); skipped 4 locally modified.',
    )
  })

  it('reports prune candidates in --dry-run without deleting or persisting', () => {
    const { packageRoot, consumerRoot } = createPruneFixture()
    const manifestPath = join(consumerRoot, '.agents-sync-manifest.json')
    const manifestBefore = readFileSync(manifestPath, 'utf8')

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune', '--dry-run'],
      env: {},
    })

    expect(result.pruned).toBe(4)
    expect(result.pruneSkipped).toBe(4)

    for (const relativePath of [
      '.agents/skills/stale/SKILL.md',
      '.opencode/agents/stale.md',
      'scripts/old-tool.js',
      'stale-root.md',
    ]) {
      expect(existsSync(join(consumerRoot, relativePath)), relativePath).toBe(
        true,
      )
    }

    // The manifest on disk is byte-for-byte unchanged.
    expect(readFileSync(manifestPath, 'utf8')).toBe(manifestBefore)

    const logs = outputOf(logSpy)
    expect(logs).toContain('Would prune: .agents/skills/stale/SKILL.md')
    expect(logs).toContain('Would prune: .opencode/agents/stale.md')
    expect(logs).toContain('Would prune: scripts/old-tool.js')
    expect(logs).toContain('Would prune: stale-root.md')
    expect(logs).toContain(
      'Would prune 4 stale file(s); skipped 4 locally modified.',
    )
  })

  it('does not drop stale entries for missing consumer files in --dry-run', () => {
    const { packageRoot, consumerRoot } = createPruneFixture()

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune', '--dry-run'],
      env: {},
    })

    expect(result.exitCode).toBe(0)
    // Dry-run must not drop the entries either; the file is simply reported as-is.
    expect(readConsumerManifest(consumerRoot).files['skills/gone/SKILL.md']).toBeDefined()
  })

  it('keeps scaffold-only namespaces out of the prune path', () => {
    const { packageRoot, consumerRoot } = createPruneFixture()

    runSync({ packageRoot, consumerRoot, argv: ['--prune'], env: {} })

    expect(existsSync(join(consumerRoot, 'memory-bank/projectbrief.md'))).toBe(
      true,
    )
    expect(
      existsSync(
        join(
          consumerRoot,
          '.agents/instructions/learned-knowledge.instructions.md',
        ),
      ),
    ).toBe(true)
    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.files['__memory-bank__/projectbrief.md']).toBeDefined()
    expect(
      manifest.files['__agents-instructions__/learned-knowledge.instructions.md'],
    ).toBeDefined()
  })
})

// ── Managed .opencode model map pruning ──────────────────────────────────────

describe('managed .opencode model map pruning', () => {
  const MODEL_MAP =
    '{\n  "agents": {\n    "coder": { "model": "deepseek/deepseek-flash" }\n  }\n}\n'
  const CODER_AGENT = 'coder agent\n'

  // Package has stopped shipping BOTH opencode.json and agents/coder.md, so any
  // surviving consumer copy is stale. `modifyModelMap` writes different local
  // contents while keeping the manifest hash at the original, simulating a
  // consumer edit.
  function createManagedOpencodeFixture({ modifyModelMap = false } = {}) {
    const packageRoot = createPackage({
      agents: { 'skills/shipped/SKILL.md': 'shipped\n' },
      opencode: { 'agents/shipped.md': 'shipped agent\n' },
      scripts: { 'memory-cli.js': '// cli\n' },
      root: { 'AGENTS.md': '# agents\n' },
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    writeFixtureFile(
      consumerRoot,
      '.opencode/agents/shipped.md',
      'shipped agent\n',
    )
    writeFixtureFile(
      consumerRoot,
      '.opencode/opencode.json',
      modifyModelMap ? '{\n  "agents": {}\n}\n' : MODEL_MAP,
    )
    writeFixtureFile(consumerRoot, '.opencode/agents/coder.md', CODER_AGENT)

    const manifest = {
      version: 1,
      files: {
        '__opencode__/agents/shipped.md': sha256('shipped agent\n'),
        '__opencode__/opencode.json': sha256(MODEL_MAP),
        '__opencode__/agents/coder.md': sha256(CODER_AGENT),
      },
    }
    writeFixtureFile(
      consumerRoot,
      '.agents-sync-manifest.json',
      `${JSON.stringify(manifest, null, 2)}\n`,
    )

    return { packageRoot, consumerRoot }
  }

  it('prunes an unmodified managed model map once the package stops shipping it', () => {
    const { packageRoot, consumerRoot } = createManagedOpencodeFixture()

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune'],
      env: {},
    })

    // The managed model map and the sibling agent file both go; the still-shipped
    // file stays. The agent file is the control proving this is a live prune path.
    expect(result.pruned).toBe(2)
    expect(existsSync(join(consumerRoot, '.opencode/opencode.json'))).toBe(false)
    expect(existsSync(join(consumerRoot, '.opencode/agents/coder.md'))).toBe(
      false,
    )
    expect(existsSync(join(consumerRoot, '.opencode/agents/shipped.md'))).toBe(
      true,
    )

    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.files['__opencode__/opencode.json']).toBeUndefined()
    expect(manifest.files['__opencode__/agents/coder.md']).toBeUndefined()
    expect(manifest.files['__opencode__/agents/shipped.md']).toBeDefined()
    expect(outputOf(logSpy)).toContain('Pruned 2 stale file(s)')
  })

  it('keeps a locally modified managed model map', () => {
    const { packageRoot, consumerRoot } = createManagedOpencodeFixture({
      modifyModelMap: true,
    })

    const result = runSync({
      packageRoot,
      consumerRoot,
      argv: ['--prune'],
      env: {},
    })

    // Only the untouched control file is pruned; the edit is protected.
    expect(result.pruned).toBe(1)
    expect(existsSync(join(consumerRoot, '.opencode/opencode.json'))).toBe(true)
    expect(
      readFileSync(join(consumerRoot, '.opencode/opencode.json'), 'utf8'),
    ).toBe('{\n  "agents": {}\n}\n')
    expect(existsSync(join(consumerRoot, '.opencode/agents/coder.md'))).toBe(
      false,
    )

    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.files['__opencode__/opencode.json']).toBe(sha256(MODEL_MAP))
    expect(outputOf(warnSpy)).toContain(
      'Skipped pruning locally modified file: .opencode/opencode.json',
    )
  })
})

// ── Manifest snapshot semantics ──────────────────────────────────────────────

describe('prune snapshot semantics', () => {
  it('never prunes a file scaffolded during the same run', () => {
    const packageRoot = createPackage({
      agents: {},
      mcpExample: MCP_EXAMPLE,
    })
    const consumerRoot = createTempDir()

    // First run scaffolds memory-bank + opencode.json and records them.
    runSync({ packageRoot, consumerRoot })
    // Second run with --prune: source package has no memory-bank, but the keys
    // were present before this run and must not be treated as stale.
    runSync({ packageRoot, consumerRoot, argv: ['--prune'], env: {} })

    expect(existsSync(join(consumerRoot, 'memory-bank', 'projectbrief.md'))).toBe(
      true,
    )
    expect(existsSync(join(consumerRoot, 'opencode.json'))).toBe(true)
  })

  it('keeps manifest bookkeeping for an emptied directory path', () => {
    const { packageRoot, consumerRoot } = createPruneFixture()

    runSync({ packageRoot, consumerRoot, argv: ['--prune'], env: {} })

    const manifest = readConsumerManifest(consumerRoot)
    expect(manifest.files['skills/dir/SKILL.md']).toBe(
      sha256('directory placeholder'),
    )
    expect(readdirSync(join(consumerRoot, '.agents/skills/dir'))).toContain(
      'SKILL.md',
    )
  })
})
