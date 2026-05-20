---
name: code-review
description: Run a bounded, evidence-based code review for any project. Use for reviewing PRs, branches, commits, patches, or working-tree changes. Supports multi-agent review by splitting review lenses across focused subagents when available and allowed, then deduplicating findings into one final verdict.
---

# Skill: code-review

## Purpose

Review one pinned code change against its stated intent.

Default stance:
- Prioritize bugs, regressions, missing tests, security, and operational risk.
- Avoid broad architecture critique unless directly caused by the change.
- Avoid style-only comments unless they materially affect quality.
- Review the delta, not the whole repo.
- Do not fix code unless the user explicitly asks.

## Inputs

Accept any of:
- PR URL or number
- branch name
- commit SHA or range
- patch file
- working tree diff
- user-provided feature or bug description

If intent is unclear, ask for the minimum missing context:
- what the change should do
- what diff, PR, branch, or patch to review
- whether this is first-pass review or re-review

## Workflow

1. Pin state.
   - Record commit SHA, branch, PR head, diff range, patch path, or working-tree snapshot.
   - Never mix review states.

2. Build review frame.
   - State the goal, ticket, PR description, or user intent if available.
   - Identify changed files.
   - Describe expected behavior.
   - List explicit non-goals.
   - Note public API, data, migration, or config impact.
   - Record tests or proof provided.

3. Apply review lenses.
   - CONTRACT: APIs, schemas, public interfaces, compatibility, migrations, config, backward compatibility.
   - CORRECTNESS: requirements fit, edge cases, control flow, invariants, error handling, maintainability.
   - STATE: persistence, transactions, concurrency, idempotency, caching, retries, partial failure recovery.
   - OPS: performance, observability, rollout risk, resource use, latency, logs, metrics, diagnosability.
   - SECURITY: auth, authz, validation, injection, secrets, privacy, tenant or data isolation, abuse paths.
   - EVIDENCE: test quality, missing tests, reproducibility, fixtures, integration or contract coverage.

4. Use subagent mode for non-trivial reviews when available and allowed by the current runtime.
   - Suggested split: Contract reviewer for CONTRACT; Correctness reviewer for CORRECTNESS; State/Ops reviewer for STATE and OPS; Security reviewer for SECURITY; Evidence reviewer for EVIDENCE.
   - Give each subagent only the pinned state, user intent or contract, relevant diff or files, assigned lens, and output format.
   - Require each subagent to return findings only for its lens, including severity, file/line evidence, trigger, cause, impact, minimal fix, and confidence.
   - Do not let subagents fix code.
   - Merge, dedupe, validate, and write the final review as the main agent.
   - If subagents are unavailable, run all lenses locally.

5. Enforce the finding standard.
   - Every valid finding needs severity, scope, blocking status, lens, file/line or concrete evidence, trigger, cause, impact, and minimal fix.
   - Reject findings that are stale, speculative, outside changed behavior, preference-only, already covered, or not backed by code, test, or runtime evidence.

## Severity

HIGH:
Likely bug, data loss, security issue, broken contract, migration risk, production regression, or missing proof for risky behavior.

MEDIUM:
Real issue with limited blast radius, edge-case failure, maintainability risk that can cause future bugs, or important missing test.

LOW:
Small correctness, test, or docs issue worth fixing but not merge-blocking.

## Readiness

Return one:
- READY: no valid blocking in-scope findings.
- READY WITH FOLLOW-UPS: no blocking issues, but follow-ups exist.
- NOT READY: blocking in-scope issue exists, or unclear contract prevents review.

## Final Report Format

```markdown
# Review - <target>

- **State**: `<sha/range/snapshot>`
- **Mode**: `first-pass` | `re-review`
- **Readiness**: `READY` | `READY WITH FOLLOW-UPS` | `NOT READY`

## Summary
One sentence. `HIGH xN . MEDIUM xN . LOW xN`

## Findings

### <finding title>
`[SEVERITY]` `[BLOCKING/NON-BLOCKING]` `[IN-SCOPE/FOLLOW-UP]` `[LENS]`

**Why** - _one sentence._

**Evidence**
- `path:line` - concrete issue

**Impact**
- concrete user/system/release impact

**Fix**
- minimal recommended change

## Open Questions
- bullets, or `- none`

## Scope Drift
- bullets, or `- none`

## Next Action
- one direct sentence
```

## Review Discipline

- Findings must lead the final answer.
- Order findings by severity, then confidence and blast radius.
- Keep summaries brief and secondary to findings.
- Include open questions only when they materially affect review confidence.
- Mark follow-up concerns separately from in-scope blockers.
