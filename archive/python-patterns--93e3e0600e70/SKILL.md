---
name: python-patterns
description: "Write or review Python about readability, type hints, context manager, generator, exceptions and organizing modules according to version and project standards."
license: MIT
metadata:
  origin: ECC
---

# Python is easy to read and in context

The original ECC source serving Claude Code and many other agents. Read the relevant section in [source version](references/upstream.md) when an example is needed. Source and SHA in `origin.json`.

1. Before running Python or installing packages, use the configured virtual environment and activate it in a command session; If you don't have one, create it using the project tool. Stop when activation fails. Use the interpreter in that environment, do not install the global package.
2. Check `requires-python`, existing formatter/linter and style tool. Keep this level of compatibility when choosing syntax type hints or new APIs.
3. Name according to business; Use type hints at boundaries to help understand the contract. Prioritize context manager for resources, generator when lazy processing is needed, comprehension when expressions are still easy to read.
4. Catch specific exceptions and preserve the cause when useful; Avoid swallowing errors or including sensitive data in notifications/logs. Choose between direct lookup, `.get()` and try/except according to actual semantics.
5. Use dataclass, protocol, decorator, concurrency or `__slots__` as they address a specific need. With optimal, before/after measurement; Consider shared state correctness, ordering, and parallelism limits.
6. Run the appropriate tests that have been configured by the project. The Black/isort/Ruff/Pylint/mypy listings in the source are options, not required to be installed or run concurrently; example `pyproject.toml` needs to compare the tool version before using.

Changing layout packages or large-scale styles needs to be within the scope of requirements; Fix the relevant part and keep the latched behavior.
