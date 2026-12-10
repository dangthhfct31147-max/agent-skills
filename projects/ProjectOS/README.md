# ProjectOS

> Public copy, December 2026. Bracketed placeholders mark information withheld from this snapshot.

ProjectOS is a workspace where the user and AI read documents, discuss decisions, and track personal projects together. ProjectOS is designed for in-session collaboration.

## Starting a session

1. The AI reads `AGENTS.md` and `PROJECT_REGISTRY.md` before giving advice.
2. The user identifies a project or a question.
3. The AI reads the relevant accessible material, summarises what is known, and identifies missing information.
4. The user and AI review status, options, and the next action where applicable.
5. When the user asks to record a decision, the AI updates the existing document and reports what changed.

Viewing or discussing a project leaves its status as recorded.

## Core files

- [AGENTS.md](AGENTS.md) contains the rules for the AI collaborator.
- [PROJECT_REGISTRY.md](PROJECT_REGISTRY.md) contains the project list and user-confirmed statuses.

Create additional records, templates, or directories when an actual need arises. Start without prebuilding Cloudflare infrastructure, APIs, multi-agent systems, or dashboards.

## Project lifecycle workflows

Work through these steps with the user during a session. Read and analyse within a clear request's scope. Ask a question only when missing information affects a decision or when new access is required. Update existing records with authorisation. The user confirms decisions to start, resume, pause, or close a project.

### 1. Discover misplaced or forgotten projects

1. Define the task's boundaries. Agree on folders, workspaces, previously supplied links, and accessible conversation history.
2. Verify available tools and actual access. Record which sources you could read, which you could not, and the search limits. Ask for missing access or paths after checking what is available.
3. Search by names, aliases, products, competitions, participants, dates, and cross-references. Open relevant material and examine its context before drawing conclusions.
4. List candidates with a working name, evidence, possible objective, aliases, relationship to known projects, and open questions. A single idea, reference, or copy does not establish a separate project.
5. Compare candidates with the registry. Require evidence before merging different names or separating material that may belong to one project.
6. Ask the user to confirm which candidates are projects, their names, and their statuses. Register or update confirmed projects when authorised. Keep unconfirmed candidates separate.

**Minimum output.** Scope, sources and main queries, candidates with evidence, possible duplicates, gaps, and decisions for the user to confirm. Qualify coverage by the sources actually checked. Apply the current baseline PAUSED status to newly identified current projects until the user confirms otherwise. Treat historical status as unknown where evidence is missing.

### 2. Start a new project or resume an existing one

**When to use this workflow.** The user wants to prepare for or actually start or resume work. Reading a record, researching, or discussing alone leaves the existing status in place.

1. Check whether the project already exists. For an existing project, read the latest stopping point, decisions, and documents before proposing a restart.
2. Establish the problem, objective, deliverable, exclusions, and verifiable completion criteria.
3. Check which documents and outputs are still useful. Distinguish evidence, ideas, assumptions, and outdated information.
4. Identify the owner, resources, time, budget, dependencies, and material risks. Record deadlines from a source or from the user's decision. Leave unknown deadlines open.
5. Propose the smallest suitable plan, including the nearest milestone and one next action with an expected output, an owner, and a duration estimate if there is evidence for it.
6. Ask the user to confirm PLANNING or ACTIVE. If two projects are already ACTIVE, flag the conflict and let the user decide how to proceed.
7. When authorised, update the existing entry with the decision, source, next action, and history. Create a separate record only when useful.

**Conditions to proceed.** The objective and completion criteria are clear, important blockers have been identified, and the user has confirmed the status. An ACTIVE project needs a concrete next action. Where a condition is missing, identify what needs clarification and retain the current status.

### 3. Maintain and review a project during a session

**When to use this workflow.** The user asks to check progress or work on a project. Review ACTIVE projects around the next action, MAINTENANCE projects around the agreed maintenance need, and PAUSED projects when the user requests a review.

1. Read the status, plan, next action, and last meaningful update.
2. Compare plans with new evidence. Record completed, ongoing, unstarted, and unverified work. Editing the record itself does not establish product progress.
3. Check sourced deadlines, risks, dependencies, stale information, and unresolved feedback. If an ACTIVE project has a reliable date and has had no meaningful update for at least seven days, flag it for an in-session review. If the date is missing, record the evidence gap. This seven-day check applies to ACTIVE projects.
4. For a confirmed deadline, identify the relevant preparation windows of 30, 14, 7, 3, or 1 day and propose the necessary checks. If a deadline has passed, focus on the remaining useful work.
5. After a milestone or competition round, summarise sourced results and feedback and propose the next objective. Status and awards require evidence and confirmation.
6. Adjust the plan with the user and agree on the next action for ACTIVE projects. If priorities or blockers change, present BLOCKED, MAINTENANCE, PAUSED, or closure for the user's decision.
7. When authorised, update the current record and history with the date, evidence, changes, decisions, and next action. Distinguish proposals from implemented changes.

**Minimum output.** Evidence-based status, changes from the last review, uncertainties, risks requiring a decision, and the next action or the confirmation still needed. Weekly reviews happen in a session when requested.

### 4. Pause a project and preserve its stopping point

**When to use this workflow.** The user wants to pause or return to a project. Silence alone does not establish PAUSED status.

1. Once the user confirms a pause, record the stopping point, including evidenced work, unfinished items, important material or outputs, the last decision, and remaining blockers. The reason for pausing is optional.
2. Record a pause end date or whether it is indefinite. Record any restart conditions the user provides.
3. Identify known external obligations and maintenance costs for the user to decide on. Tell the user which actions are still proposed before changing a booking, service, or commitment.
4. Preserve source material in place and record PAUSED status when authorised. A PAUSED project does not require an execution task, inactivity warning, or periodic restart reminder.
5. When the user wants to resume, review the latest stopping point, check whether deadlines and dependencies still apply, and follow workflow 2. Reassess the old plan against current conditions.

**Minimum output.** A readable stopping point, open issues, links to key material, pause duration or an indefinite marker, and any known restart conditions. Mark missing fields as unknown.

[REDACTED_PROJECT_STATUS]

### 5. Close a project and capture lessons

**When to use this workflow.** The user wants an assessment of completion or decides to stop permanently.

1. Review the original objective, deliverable, completion criteria, and evidence. If criteria were never defined, describe the work actually done and agree on evaluation criteria before changing status.
2. Distinguish COMPLETED when the agreed objective is met, CANCELLED when the user chooses to stop permanently before it is met, and PAUSED when resuming remains possible.
3. List deliverables, supporting evidence, known limits, unfinished work, handoff duties, and remaining obligations. Identify which actions still require the user's decision.
4. Summarise lessons with the context, what worked, what did not, evidence or hypotheses, a reusable practice where supported, future recommendations, and sources. Keep lessons with the existing record where practical. Qualify conclusions drawn from one result or review.
5. Ask the user to confirm the closure decision and date. Until then, record it as proposed and keep the current status.
6. When authorised, update the status, outcome or reason, link to the final artefact, open items, and history. Keep original documents in place for later reference.
7. Revisit closed projects to read material or learn from outcomes. Reopening requires user confirmation and workflow 2.

**Minimum output.** The confirmed closure decision, evidenced results, final links or known gaps, open duties, and lessons that can be found again. List any obligations whose responsible party remains unclear.

## Initial status baseline

[REDACTED_PRIVATE_REGISTRY_BASELINE]

## Documents and access

The planned storage arrangement uses Google Drive for original documents and allows GitHub for configuration, templates, and code. This workspace currently relies on in-session access to records and documents.

The AI can read only material available through the tools and permissions in the current session. State which sources could not be accessed and preserve original files in place unless the user authorises changes.

## Tracking limits

ProjectOS supports checking progress and discussing reminders in a session. Background tracking, scheduled runs, and automated notifications may be added if requested.
