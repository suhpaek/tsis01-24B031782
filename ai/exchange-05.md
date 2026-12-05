---
id: 5
date: 2026-12-06
tool: OpenAI Codex subsession
model: GPT-6 (label visible in session)
stage: debugging
---
## Prompt summary
Diagnose the sandbox worker error and the Next.js prerender error separately.

## Exact prompt
My first local production build compiled but TypeScript worker creation failed with spawn EPERM under the sandbox. The approved rerun exposed a prerender error because request headers were read by the root layout while Next cache components were enabled. I disabled cache components, made the root layout dynamic, and the build now passes with locale-specific `<html lang>` output. Analyze this debugging path for cause, minimal fix, and regression checks. Do not claim you ran commands or tests.

## Complete response
There were two separate failures. First, `spawn EPERM` occurred because the TypeScript worker could not be created in the sandbox. The approved rerun exposed a different failure, so the worker error is evidence of an execution restriction, not by itself an application defect. Second, the prerender error occurred because the root layout read request headers while Next.js cache components were enabled; that configuration conflicted with request-dependent locale lookup. The minimal configuration fix was to disable cache components and mark the root layout dynamic, allowing it to read the locale header and emit matching `<html lang>`. The reported build passed after the change; this response did not independently verify it. Regression checks: confirm the production build, ensure `/kk`, `/ru`, `/en` each emit the right language, check unknown locale behavior, and verify the locale selector reaches the matching route.

## Output used
Separated sandbox permission constraints from the actual Next.js prerender configuration and documented the regression checks in `docs/04_testing.md`.

## Problems found
Build first failed with `spawn EPERM`; the escalated rerun revealed the cache-component/header prerender conflict.

## Changes made
Disabled `cacheComponents`, set the root layout to dynamic, and confirmed the later production build passed.

## Verification sources
Build output in `docs/evidence/build-and-lint.txt`; locale HTTP checks in `docs/evidence/http-checks-2026-12-06.json`.
