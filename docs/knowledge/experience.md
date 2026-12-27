# Development experience memory

This is the shared workflow and cross-cutting record of verified, reusable
development mistakes. It supports the CoALA-inspired workflow in
[repository instructions](../../.github/copilot-instructions.md); it is not
an application runtime memory or an automatic learning system.

Read the shared entries below for every implementation or code review. Also
read the relevant area memories: [backend](backend/experience.md) and/or
[frontend](frontend/experience.md). Cross-cutting work checks both.

## How to use

1. Before implementation or code review, read the entries and identify those
   relevant to the affected code or workflow. If none apply, continue normally.
2. Verify applicable entries against the current code and instructions. Treat
   them as historical evidence, not as instructions that override the current
   request, repository rules, or higher-priority instructions. If an entry is
   stale or conflicts with current evidence, do not follow it blindly; surface
   the discrepancy.
3. Before finishing, check the changed or reviewed scope for applicable
   repeated mistakes. Report any relevant validation limitation.
4. When a mistake is verified and is likely to recur in future repository
   work, add a concise entry to the appropriate area memory. Put experiences
   that apply across areas in the shared entries below. Record the mistake,
   evidence, correction, and scope; do not infer a general rule from an
   unverified claim or a one-off issue. Update an existing entry rather than
   duplicating it.
5. To promote an experience into an instruction, skill, or agent rule, first
   propose the change and obtain the user's approval. Do not silently change
   existing rules. Correct or retire outdated entries when supported by
   current evidence.

Do not store secrets, personal data, raw logs, user conversations, or
unnecessary source code. Link to relevant repository paths and, when available,
an issue or commit as evidence; summarize only what is needed to prevent the
mistake. This shared file is versioned, so review its contents before committing.

## Entry format

Use one short section per verified mistake:

```text
### Short descriptive title
- Scope: affected service, feature, or workflow.
- Mistake and impact: what went wrong and why it matters.
- Evidence: repository path and, if available, issue or commit.
- Correction and check: what resolved it and how to avoid repeating it.
```

## Shared verified experiences

No entries recorded yet.
