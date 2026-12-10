---
name: technical-design-review
description: "Review technical plans for new projects, architecture choices, and risky multi-system changes. Check options, figures, and assumptions before coding. Use a brief review for small changes."
---

# Technical design review

Provide a possible implementation, with evidence for the assumptions that change the choice. Used for initial planning, architectural changes and plan reviews; only planning requirements keep that scope intact.

## Choose the depth of review

- **Small correction, easy to reverse, clear design:** checks requirements, affected boundaries and acceptance cases; Use the existing code editing process. Only open the branch below when a decision has a significant impact.
- **Significant Decision:** go through the applicable items below. Digging deeper into factors that can eliminate options or recommendations; Record reason for inapplicability. Use existing project documents, only create separate records when helping with implementation or review.

## 1. Define the question and environment

Read the project guide, README, requirements, architecture, and related ADRs. With an existing codebase, use code search/CodeGraph according to the question and check execution boundaries; Documents that do not match the code should be clearly noted.

Identify the users, real workflows, observable outcomes, scope, mandatory constraints, and acceptance criteria. Indicate the device/client, deployment environment, provider and affected version. Distinguish mandatory conditions from trade-off goals.

Record verified facts, assumptions, and missing facts separately. Reuse granted information and permissions; Only ask when there is a lack of data that truly affects the decision and cannot be verified from available sources.

**Pass this step:** Each key requirement has an environment and a pass/fail observation; Identify unknowns that could change the choice.

## 2. Compare possible options

Include the option to keep/utilize the existing system as a benchmark when appropriate, along with other practical options. Compare the same load, data, duration and scope. If only one option remains viable, state the constraint that eliminates the other options.

For each remaining alternative, record the module/data boundaries, dependencies, operations, change costs, and trade-offs affecting the decision. Distinguish the current sufficient solution from the conditional expansion path; Set the threshold for changing plans instead of designing all future scales in advance.

Reuse the boundary/module analysis section of `improve-codebase-architecture` and `api-and-interface-design` when changing contracts. Look up the actual skill available in the client; keep the project's conventions and APIs. Open the interview/design selection session only when the user requests it or there are significant impact options that cannot be decided from the assigned scope.

## 3. Check source and platform contract

With API capabilities, limited provider or library behavior underpinning the design, use Context7 if available, then compare official documentation to the correct version when details are unclear. Use a practical schema tool; When tools are lacking, reading the official source or local code/version is allowed and limited logging.

Record source with locator, version/date, scope of application and actually read portion. Separate declaration of support, valid configuration, and run behavior. Consult `evidence-research` when having to compare multiple sources; Access errors only prove that part has not been checked.

**Pass this step:** possibility requires proof of the correct version or is made into a hypothesis to be tested; Do not use feature names or config parse replaced by implementation credentials.

## 4. Calculate and test the decision assumption

When load, latency, data or cost affects selection, read [quality control](references/quantitative-checks.md). Calculate decision numbers using off-the-shelf execution tools; Keep input, formulas, units, commands and results for review. Compare both the normal state and the reasonably bad situation; state the assumed dependency.

With missing assumptions that could cause the solution to not meet the requirements, design a small experiment: hypothesis, environment, data, pass/fail threshold, and act on the results. Run within existing permissions and resources if scope allows. Testing that has an out-of-scope side effect or cost requires permission for the action itself; Continuing the independent part is allowed.

Specify evidence at the compute, fixture/mock, sandbox or client/provider/real device level. The test must touch the correct receiving next layer output; Simulation tests do not confirm the actual performance of the provider. If it cannot be run, write down the pending test and the consequences for the choice.

**Pass this step:** number of decisions whose calculations were run; Critical assumptions have test results or options recorded with conditions and clearly indicate the test step before the dependent commitment.

## 5. Check implementation path and failure

According to the actual boundary change, check the applicable factors:

- Auth/permissions, sensitive data, tenant and secret location; based on exposure and existing permissions.
- Invariant data, contention/transaction, retry/idempotency, timeout with unknown result, lost connection and resynchronization.
- Loss of dependency, load limit, backpressure, degraded mode and intentional error visibility via log/metric.
- Caller compatibility, migration/backfill, backup and recovery, rollout/rollback, and limits when data has changed.

Select the first implementation slice that demonstrates significant cross-layer flow. Record dependencies, pass criteria, acceptance environment, stop conditions and test methods on the version the user actually uses. Separate the part that needs to be done immediately from the part that requires sufficient evidence; Use output milestones instead of inventing exact durations.

These items are in-scope design checks. If you need specialized security reports, use the corresponding skill with the correct activation conditions and permissions; keep the language/tool ​​limit of that skill.

## 6. Critical review of the final plan

With a significant decision, when you have the tools and assignment rights, use a new reviewer, separate from the author's history. Read [giao reviewer](references/final-plan-review.md) and sends a self-contained prompt with the original request, required source/data, and plan version to check.

Reviewer checks feasibility, abandoned options, sources, calculations, general assumptions and failure cases; deduce the decision test from the original data. Rerunning the author's model only proves reproducibility. The reviewer does not receive the desired verdict or only the summary chosen by the author.

If you don't have the tools or permission to separate the reviewer, then review it yourself according to the same criteria and record it. **has not yet been independently reviewed**. Keep the existing model, reasoning, permissions, and providers. Reviewer numbers or approvals do not replace evidence.

Edit according to the verified finding and review the changes and related effects. Review results are tied to the version/file read; The change plan must check the impact before inheriting the conclusion.

## Handover and conditions for moving forward

Return recommendations with reasons, compare options, evidence/assumptions, calculations and tests that have/have not been run, implementation/acceptance plan, open findings. Secondary tables or files are only needed to help with traceability; Avoid copying the same conclusions into multiple documents.

- **Ready:** constraints of implementation scope have sufficient evidence; no more finding can fail that part.
- **Conditional:** correctly states the open assumptions/findings, tests, decision thresholds, and dependent steps. Testing can be carried out or a standalone implementation has been assigned.
- **Need to change plan:** evidence indicates constraint violation; suggest a more feasible option and the missing test.

Do not determine feasibility by self-scoring. Distinguish between completing the plan, being allowed to deploy and having the system accepted; Once the user has assigned execution, continue the qualified part within that scope.
