---
name: dotnet-best-practices
description: "Write or review .NET/C# about naming, async, disposal, DI, logging, configuration and module responsibilities; Stick to the target framework and conventions of the solution."
license: MIT
---

# .NET/C# according to solution standards

Transferred from GitHub Copilot skill. [Source version](references/upstream.md) is preserved; `${selection}` in the source corresponding to the code, file or diff the user is requesting processing. Source and SHA in `origin.json`.

1. Read `AGENTS.md`, `.editorconfig`, project/solution, target framework, `LangVersion`, nullable settings, analyzer and neighboring code.
2. Keeps the namespace, naming and organization of the solution. Separation of responsibilities when helping to understand the flow; add interface/factory/base class when there is a specific replacement, lifecycle or reuse need.
3. With async, check I/O, cancellation, exception and UI context. Avoid blocking on Tasks and use async according to the calling thread. Consider `ConfigureAwait(false)` in library/UI context, not mechanically applicable.
4. Manager `IDisposable`/`IAsyncDisposable` and lifetime DI are the correct owners; Avoid service lifetime causing incorrect state retention. Use constructor syntax appropriate to your project version and style.
5. Use existing logging, localization and configuration; Keep error information useful and avoid exposing sensitive data. XML docs focus on public contracts that need to be explained according to project policies.
6. Run the appropriate build, analyzer and test of the solution; Check the runtime involved when changing behavior, especially UI and native interactions.

The source attaches several options to the sample project: MSTest, Moq, FluentAssertions, Semantic Kernel, sample namespace, resource layout and Command Handler. They are not required dependencies and do not change the framework, libraries, or architecture the project has chosen.
