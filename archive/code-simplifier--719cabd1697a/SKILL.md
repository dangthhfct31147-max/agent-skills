---
name: code-simplifier
description: "Compact code, improve readability and reduce nesting when refactoring or reviewing newly edited parts; Maintain project behavior and standards."
license: Apache-2.0
---

# Make code easy to read and maintain

Adapted from Sentry, kept [source version](references/upstream.md) to compare principles and examples as needed. Source information and SHA in `origin.json`.

1. Identify the section that just changed and the behavior that must be kept. Expand scope as required by users.
2. Read `AGENTS.md`, formatter/linter configuration and neighbor code. Follow project standards; `CLAUDE.md` is an additional source if the project uses it. ES modules options, `function`/arrow, return types and React in the source are stack examples, not required for every project.
3. Reducing nesting, duplicate branches, ambiguous variable naming, and abstraction does not help understand the problem. Use guard clauses or function splits when they make responsibilities clearer. Keep the useful abstraction and comment explaining why.
4. Prioritize clear read stream; Don't change an easily understood expression into multiple steps just to increase the number of lines, or compress multiple responsibilities into a single line. For performance-sensitive routes, check the impact of allocation and number of passes.
5. Run formatter, lint, type check and appropriate tests are available; Review the diff to confirm the scope and behavior. Record verification limits if any.

Advice in the source should be considered according to the language, version and proof of the project. The destination is easier to understand but still correct.
