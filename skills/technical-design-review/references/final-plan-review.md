# Brief an independent technical plan reviewer

Used for significant decisions when tools and authority are assigned. The new reviewer is not the plan author or the agent who jointly developed the recommendation. Separate history using client mechanism; If not possible, state the actual level of independence.

## Job assignment package

Original requirements/constraints level, data and sources to read, final plan version, associated test scripts/inputs/logs, and read/write scopes. Provide real path and locator; If the reviewer does not have access, provide the necessary original content in the prompt. Set scratch separately when you need to write tests.

Keep the expected conclusion, self-grading points, and author's argument history out of the prompt. The reviewer still needs all the options considered, reasons for choosing/rejecting and evidence in the plan; Hiding history must not make the decision binding.

## Self-contained prompt for adjustment

> Review the technical plan at `<plan/version>` against the original requirements `<requirements>` and supporting data or sources `<paths/locators>`. Read `<scope>` and record checks in `<authorised scratch location>`. Leave the deployment plan, configuration, and system intact. Preserve other contributors’ changes and use the current model, permissions, and tools.
>
> Read requirements/data ahead of schedule. Check the required constraints and a simple feasible solution may be overlooked. With the selected variable number, deduce the calculation yourself from the original input before comparing the solver script; Record commands, input and actual results. Check source/API correct version, data/permission boundary, failure/retry, migration/rollback and acceptance at actual output, according to relevant section.
>
> Find the assumption that all alternatives use and show how to reject it; Do not consider multiple parties agreeing as verification. Missing data or tools are recorded as untested, with consequences. Reuse permissions granted to the test itself; Only try on production, incur costs or create side effects when that action falls within the assigned scope. If you lack permissions for a test, write the checkpoint and continue the independent part.
>
> Returns findings with locator, evidence/test, impact on decision, and revision/retest condition. Distinguish a verified error from a hypothesis to be tested. State the checked/unchecked part, the version or hash of the read file when possible, and the ready/conditional/need to change solution conclusion according to the original constraint. Do not edit the plan yourself.

## Process results

A finding blocks the dependency when there is evidence of a constraint violation or when the essential capability remains unverified. Specify the affected steps, tests and reopening conditions; The independent part can continue according to existing rights. The level label must be based on impact, not just on words or architectural preferences.

Main agent verifies findings, updates plans, and requests revisions and related impacts. If the file changes during review, confirm the read version before inheriting the conclusion. When evidence cannot be collected, hand over a conditional plan with clear testing steps; keep the unchecked state instead of increasing the number of rounds or scoring yourself to finish.
