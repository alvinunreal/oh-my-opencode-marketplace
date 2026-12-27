# oh-my-opencode marketplace

This repository is the GitOps source and static registry for curated
`oh-my-opencode-slim` marketplace bundles. The hosted registry URLs are:

<https://registry.ohmyopencodeslim.com/v1/>
<https://registry.ohmyopencodeslim.com/v2/>
<https://registry.ohmyopencodeslim.com/v3/>

## Contract

The registry uses the plugin's published marketplace contract, importing its
`oh-my-opencode-slim/marketplace-contract` subpath. The repository does not
copy the manifest schema, digest algorithm, summary projection, index schema,
or artifact path rules. The v1 contract's registry schema version is `1` and
its digest domain is `marketplace-bundle-v1`. The v2 contract's manifest
schema version is `2`, registry schema version is `3`, and digest domain is
`marketplace-agent-bundle-v2`. The v3 contract's manifest schema version is `3`
and digest domain is `marketplace-agent-bundle-v3`; v3 has its own index and
artifact tree.

Source attribution and license notices for adapted third-party agent prompts are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Contributing a package

Add one canonical source bundle at the versioned source root:

```text
packages/<publisher>/<package>/<version>/package.json
```

V2 agent bundles use the isolated migration root:

```text
packages/v2/<publisher>/<package>/<version>/package.json
```

V3 agent bundles use a separate source root and structured routing fields:

```text
packages/v3/<publisher>/<package>/<version>/package.json
```

V3 routing requires non-empty `lane`, `stats`, `delegateWhen`, and `avoid`
values. Each `delegateWhen` line must be 1–160 characters after trimming,
with no CR or LF characters; provide 1–8 unique lines. Split distinct routing
conditions into meaningful lines rather than truncating them. These limits
come directly from the published contract, not a registry-specific override.
V3 extensions are append-only (`extends.promptMode` must be
`append`).

An agent version directory may also contain an optional `avatar.webp`. It must
be a square WebP image no larger than 512 KiB. The build publishes it as
immutable generated content at the matching versioned URL:

The v2 and v3 artifact paths are shown below.

Avatars are separate from the signed agent manifest and registry index. Like
the manifest, an avatar is immutable once published; publish a new version to
change it. No other files are allowed in a version directory.

The file contains the contract-defined `{ "manifest": ... }` bundle. The
publisher, package, and exact semantic version directory names must match the
manifest's `id` and `version`. Versions are immutable: publish a new version
for any change; never modify an existing version or its generated artifact.

The checked-in `dist/v1/` tree is the complete immutable v1 catalog. V2 source
bundles live separately under `packages/v2/`; its generated tree contains the
v2 index and artifacts at the exact paths defined by the contract:

```text
dist/v2/artifacts/<publisher>/<package>/<version>.json
dist/v2/artifacts/<publisher>/<package>/<version>.webp # when avatar.webp exists
```

V3 source bundles generate independent artifacts:

```text
dist/v3/artifacts/<publisher>/<package>/<version>.json
dist/v3/artifacts/<publisher>/<package>/<version>.webp # when avatar.webp exists
```

`catalog.json` is the registry-owned package list. Every source package ID has
exactly one active entry and every catalog entry must have a matching source
package. Removing a package means deleting its source, catalog entry, and
generated artifacts; the build prunes generated output rather than retaining
retirement records or tombstones.

Use `bun run catalog:list` to inspect the package list before running the normal
build and validation commands.

Remote installation and web-displayed package references should use an exact
version. Use the package IDs `alvin/janitor` and `alvin/paladin` (not display
names or author names), for example:

```sh
bunx oh-my-opencode-slim@3.0.0-beta.12 marketplace install alvin/janitor@1.0.1
bunx oh-my-opencode-slim@3.0.0-beta.12 marketplace install alvin/paladin@1.0.1
```

## Validator

`alvin/validator@1.0.1` runs established test, lint, typecheck, and build commands.
It captures full logs on disk and returns concise command/exit-status evidence,
failure excerpts, and blockers. It does not edit code or tests. Proctor remains
the separate test-sufficiency reviewer.

Validator inherits the session model; configure `agents.validator.model` in the
plugin to select an available cheap hosted or local model. Delegate noisy or
long-running checks after writers finish; keep trivial checks with their owner.

## Fast Generic

`alvin/fast-generic@1.0.0`, by Alvin, executes bounded mechanical shell work,
normal Git commits and pushes, and established validation commands. It returns
command and exit-status evidence, commit hashes, and relevant log paths.
Validator remains the specialist for long or noisy validation runs.

Fast Generic is standalone and inherits the session model, with no pinned
provider, model, or reasoning variant. Configure `agents.fast-generic.model`
to choose an available fast model. It bundles no skills or MCPs and grants
only `read`, `glob`, `grep`, and `bash`.

Its prompt requires inspection before Git writes, intended-file staging,
preservation of unrelated staged work, and an explicit user request for the
exact destructive history operation. It does not edit code or repair failing
checks. These are prompt policies; shell access is not a filesystem sandbox.

```sh
bunx oh-my-opencode-slim@latest marketplace install alvin/fast-generic@1.0.0
bunx oh-my-opencode-slim@latest marketplace enable alvin/fast-generic
```

Restart OpenCode after enabling it. The package includes the approved courier
artwork.

## Debugger

`alvin/debugger@1.0.0` investigates a live process, waits for a supported trigger,
and captures relevant stack frames and values before following the agreed
pause/resume policy. Launch it as a background task for blocking waits. It
reports target state, cleanup, unsupported capabilities, and evidence artifacts;
it does not repair application code or install a debugger server.

Install and enable it in a configured plugin preset, then restart OpenCode:

```sh
bunx oh-my-opencode-slim@latest marketplace install alvin/debugger@1.0.0
bunx oh-my-opencode-slim@latest marketplace enable alvin/debugger
```

A debugger backend is required. The package grants `read`, `glob`, `grep`, and
`bash`, with no default MCP dependency: an established debugger CLI can be used
through the shell. To use an existing OpenCode debugger MCP, explicitly select
its configured server name in the plugin configuration (the example assumes
your server is named `debugger`):

```json
{
  "agents": {
    "debugger": {
      "mcps": ["debugger"]
    }
  }
}
```

This selects an already configured MCP; it does not provision one. Backend
support determines conditional breakpoints, bounded event waits, cancellation,
and frame inspection. Unsupported requirements return `BLOCKED`. Provide the
target, breakpoint/condition, deadline, requested evidence, and pause/resume
policy when delegating. MCP-specific tool names are discovered from the backend.

The model inherits the session by default; use `agents.debugger.model` to choose
another configured model. Validator runs checks; Debugger collects live runtime
evidence; implementation agents own repairs.

## Skeptic and Principal

`mhenke/skeptic@1.0.0` stress-tests proposals before implementation, examining
failure scenarios, effort estimates, and conditions for success. Use Arbiter
for reviewing completed code.

`mhenke/principal@1.0.0` is the last-resort technical authority for one decision
cheaper specialists could not settle. Provide the prior attempts, their evidence,
and the remaining decision; it commits to a recommendation and hands control back
to the orchestrator. Ordinary technical advice belongs to Oracle, merge review to
Arbiter, and initial troubleshooting to the ordinary specialists.

Both packages ship with character artwork: an owl scholar for Skeptic and a
celestial construct for Principal.

Both packages inherit the session model and include no skills or MCP dependencies.
For Principal, explicitly configure a frontier/premium reasoning model with a
suitable reasoning budget. Its prompt and routing do not select a stronger model;
without an override, it uses the session model even when invoked as an escalation.

## Mesugaki

`bacondroid/mesugaki@1.0.2` is a read-only review lane that challenges a
completed change with the "Mesugaki Driven Development" persona:
every finding carries file:line evidence or a reproducible failure, hot fixes
are rejected in favour of the root cause, and nothing is sugar-coated. It
returns a verdict and never edits files.

The package ships with original marketplace artwork. Persona sources and
artwork attribution are recorded in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). It inherits the session
model and includes no skills or MCP dependencies.

## Loremaster

`hyperpostulate/loremaster@1.0.0` is the reverse-engineering and artifact-lore
specialist for shipped binaries, Electron/JavaScript apps, archives, firmware,
Android/JVM/.NET artifacts, browser pages, and recorded traffic. Every
investigation routes through the `reverse-engineer-anything` skill and the REA
MCP server, distinguishing observations, inferences, and unknowns and citing
Evidence IDs, file offsets, hashes, or source locations.

Install the `reverse-engineer-anything` skill and configure the REA MCP server
as `rea` separately. On OpenCode 2.3, set `"codemode": false` in the existing
`mcp.servers.rea` entry so its tools are available directly. Loremaster does
not request the Code Mode `execute` tool. Missing dependencies can prevent
the agent from starting.

Loremaster inherits the session model and has repository search, read and
shell access. Use ordinary repository tools for source architecture questions.
Agent by [hyperpostulate](https://github.com/hyperpostulate), with original
AI-generated marketplace artwork by Alvin.

## Local verification

The repository pins Bun `1.3.14`, TypeScript `7.0.2`, and Wrangler `4.131.1`
for reproducible local and CI results.

```sh
bun install --frozen-lockfile
bun run build
bun run validate
bun run verify-generated
bun test
bun run typecheck
```

`build` regenerates v2 and v3 indexes, writes missing artifacts, and removes
stale generated artifacts. Existing artifacts are immutable while their source
package remains published. `dist/v1/` is never generated or rewritten by this
command. `validate` checks source identity, canonical indexes, complete artifact
coverage, digests, and stale/deleted/modified artifacts. `verify-generated`
checks all three versioned trees, including that v1 has not drifted.

## Deployment

Cloudflare Workers Static Assets is configured in `wrangler.toml` and
`src/worker.ts`. A single `wrangler deploy` uploads the complete `dist/` tree
atomically. The Worker serves only
`registry.ohmyopencodeslim.com/v1/*`, `/v2/*`, and `/v3/*`, mapping each versioned root
to its assets. Versioned artifact paths receive
`max-age=31536000, immutable`; both catalogs and other registry output receive
short-lived, revalidated caching (`max-age=60`).

Publish manually from a current `main` checkout after completing the local
verification above. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in
the shell environment, or use an authenticated Wrangler login. GitHub Actions
builds and verifies the registry; it does not deploy it.

For Global API Key authentication, map the existing `CLOUDFLARE_GLOBAL` value
to Wrangler's `CLOUDFLARE_API_KEY` environment variable and set
`CLOUDFLARE_EMAIL` to the account email.

```sh
bun run deploy
DEPLOY_SMOKE_CACHE_BUST="$(git rev-parse HEAD)-$(date -u +%Y%m%dT%H%M%SZ)" \
  bash scripts/verify-deployment.sh
```

`deploy` refreshes and verifies `origin/main` immediately before uploading the
complete `dist/` tree in one Wrangler deployment. Generated output must be
committed. The smoke script uses a unique cache-busting query without following
redirects, requires HTTP 200, byte-compares all three indexes and every referenced
artifact with local output, and checks both cache policies.

The public [marketplace page](https://ohmyopencodeslim.com/marketplace) uses a
generated snapshot in the separate
[website repository](https://github.com/alvinunreal/com.ohmyopencodeslim).
After publishing the registry, run `bun run deploy` in that checkout to refresh
the snapshot and publish the updated agent listings.

`bun run validate-deploy` checks Wrangler configuration without deploying. No
Cloudflare credentials are stored in this repository.
