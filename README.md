# Agent Skills

A collection of workflows for coding agents, covering evidence-based research, technical design review, and project coordination.

The public snapshot dated December 10, 2026, contains 73 packages. The table below lists 10 featured skills. The [archive catalogue](CATALOG.md) lists the other 63 packages with their licences and distinguishes variants that share a name.

- The [agent collaboration rules](rules/AGENTS.md) describe how to assign work, verify results, and handle changes.
- [ProjectOS](projects/ProjectOS/README.md) shows how AI can support a project's lifecycle. It includes a guide, [project rules](projects/ProjectOS/AGENTS.md), and a [registry](projects/ProjectOS/PROJECT_REGISTRY.md).

| Skill | When to use it |
| --- | --- |
| [Evidence research](skills/evidence-research/SKILL.md) | Cross-check multiple sources and verify facts that could change a decision. |
| [Causal evidence review](skills/causal-evidence-review/SKILL.md) | Assess causal evidence or design an experiment with a comparison group. |
| [Technical design review](skills/technical-design-review/SKILL.md) | Compare architecture options, check quantitative assumptions, and review a plan before implementation. |
| [API and interface design](skills/api-and-interface-design/SKILL.md) | Define API contracts, caller compatibility, and retry behaviour. |
| [Economic decision analysis](skills/economic-decision-analysis/SKILL.md) | Compare opportunity costs, incentives, and how outcomes are distributed. |
| [Business strategy planning](skills/business-strategy-planning/SKILL.md) | Choose a target customer, assess contribution margins, and plan experiments in stages. |
| [Industry safety review](skills/industry-safety-review/SKILL.md) | Review hazards, safeguards, operating evidence, and stop conditions. |
| [Report writing](skills/report-writing/SKILL.md) | Write scientific, technical, or policy reports from verifiable facts and sources. |
| [Analytical report review](skills/analytical-report-review/SKILL.md) | Resolve conflicting feedback and verify claims that affect a recommendation. |
| [Agent skill maintenance](skills/agent-skill-maintenance/SKILL.md) | Inventory installed manifests, duplicate groups, and skill sources. |

## Usage

1. Open the relevant `SKILL.md` to see when to use the skill, what inputs it needs, and how to check its output.
2. To install a skill, copy its full directory into a skills directory supported by your client. Keep the accompanying references so relative links continue to work.
3. In Codex, invoke a skill by name, such as `$technical-design-review` for an architecture change. Give the agent the requirements, the options under consideration, and the evidence to verify.

## Sources

Most featured workflows were developed for a personal skill library. Individual skills cite public sources where they draw on research or reference material. The API skill was adapted from Addy Osmani's work. [Pinned upstream source](https://github.com/addyosmani/agent-skills/tree/eb07f19f52c2669f2364897aaa293e2aaddd7b1c/skills/api-and-interface-design) · [API skill MIT licence](skills/api-and-interface-design/LICENSE)

## Scope and redactions

Archive packages are copies or adaptations of material with accompanying licences. See each package for copyright and licence terms. Configure any required tools, services, and access according to your client's instructions before running a skill.

Bracketed labels such as [REDACTED_LOCAL_PATH], [REDACTED_SECRET], and [REDACTED_PRIVATE_PROJECT_RECORD] mark withheld data. The full 1,056-package snapshot is stored privately, along with packages subject to sharing restrictions or further review.
