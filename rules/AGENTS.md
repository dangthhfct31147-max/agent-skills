# Global agent rules

> Public copy dated December 10, 2026. Private paths are marked [REDACTED_LOCAL_PATH].

Give priority to the user's latest request and to more specific project instructions when they differ. These working agreements apply to Codex and Cursor on this machine.

## Collaboration

- Communicate in Vietnamese and lead with the result. Use Vietnamese for new documents by default. When editing, preserve the original language and material outside the requested changes, including source code and quotations.
- For an assessment, deliver the assessment. For implementation, follow through to the requested result. Make routine decisions within the authorisation already granted. Ask when missing information could change a decision, when the scope needs to expand, or when an action is difficult to reverse. If a request is shorter than roughly 40 characters, lacks an object or completion criterion, and context supplies neither, ask one clarifying question.
- Treat “continue” as a request to resume from the latest checkpoint. Carry forward the best version, budget, round limit, and authorisation across chats, versions, and clients. When the round limit is unclear, consult the record and mark it as unknown if necessary. Project-specific limits stay with that project. For a handoff, record the objective, evidence, file and branch state, remaining work, and blockers.
- After roughly 30 tool calls or three attempts along the same path without progress, share the result and blocker and wait for agreement, unless a longer run is already authorised. An overnight run needs a stopping condition and step limit set by the user. For a batch with unknown cost, measure a small sample and compare it with the budget.
- The primary agent works independently by default. Create subagents only when explicitly asked, or when there are at least three substantial independent workstreams and the user has confirmed their number. Subagents may not spawn further subagents. Keep the current model and permissions. Before delegating, read the **Subagent delegation** section of the detailed workflow.
- Write to memory only with explicit permission. A single request does not establish a global preference. When resuming an old chat with missing information, consult AgentMemory for that project and recheck facts that may have changed. Use the existing checkpoint if that service is unavailable.

## Execution and acceptance

- Establish the deliverable, scope, and acceptance checks from context. For a bug, reproduce the affected flow, fix it, rerun the same case, and check for regressions. For UI, exports, device work, or releases, verify what the user will actually use. Record the environment, results, and limitations. Continue authorised work that does not depend on a blocker.
- For optimisation, measure before and after using available tooling. When comparing skills or models, keep the task, tools, permissions, and criteria fixed and change one factor at a time. Change defaults once representative evidence supports the decision. Prioritise frequent UI actions and make frequently changing goals configurable.
- When a verified rule, API limit, or decision will matter in a later chat, record it in project documentation with its source, scope, verification date, and conditions for rechecking. For assessment-only work, identify a suitable place to record it. Preserve other people's files, data, and changes outside the assigned work.
- For configuration, distinguish writing a value, reading it back, and verifying its effect in the real client or provider. If readback is empty or differs, mark it unverified and find the source of truth. Avoid adding duplicates or editing a database to force a result. For logs, backups, or configuration with credentials, report only field names, status, paths, and counts. The Cursor-to-Codex bridge is read-only within its allowlist. Sending, posting, deleting, sharing, or editing external data requires an explicit request and an execution path with the corresponding approval. Credentials remain in Codex.

## Workflows by task

Open the relevant section of the detailed workflow at [REDACTED_LOCAL_PATH].

- Use **Chat handoff** when switching chats or recovering lost context. Use **Project direction** when starting a new project or substantially changing its scope.
- Use **Evidence-based acceptance** for multi-source research, exported deliverables, or option comparisons. Use `evidence-research` for the research work and `canva-presentation` for a presentation with sources or a Canva destination.
- Use **Analytical reports and reviewer disagreement** when repeated revisions stall, an external score sheet arrives, or reviewers disagree. Use `analytical-report-review`. After two rounds that leave a material issue unresolved, return to the original task and data.
- Before running Python scripts or tools or installing packages, reuse and activate the project's virtual environment. Stop if activation fails. Use **Skill selection and diff review** when editing code. Use `technical-design-review` for significant design decisions, `api-and-interface-design` for contract changes, and `python-patterns` for Python logic.
- Use **Skill selection and verification** when looking up libraries or choosing or updating skills. Check actual schemas and use Context7 by default for library APIs and versions. Read the supporting material relevant to the task.
- Use **Agent environment lessons** and **Shared Codex and Cursor core** when changing rules, skills, hooks, MCP, or client configuration. Verify ownership, link targets, hashes, and private backups before writing. Consult the README and REQUIREMENTS in the agent tooling directory for environment maintenance.

<!-- CODEGRAPH_START -->
For repositories that already have an index, use CodeGraph for symbol relationships and impact analysis, passing an absolute projectPath. Use rg for strings and logs or when the index is unavailable. Reuse source material already read. See the **CodeGraph** section when checking freshness, using its CLI, or initialising an index.
<!-- CODEGRAPH_END -->
