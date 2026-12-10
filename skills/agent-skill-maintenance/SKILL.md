---
name: agent-skill-maintenance
description: "Review, update and clean up skill sets or agent instructions when users request maintenance of the Codex environment."
---

# Skill maintenance and agent instructions

## Inventory

Run `node scripts/inventory.mjs --help` in the skill folder to view parameters. Script reads metadata and SHA-256 of `SKILL.md`, JSON output for quantity, duplicate name, missing manifest, and error link; Do not edit or delete skills, call networks or read authentication information. `--output` writes reports only at the specified path.

Compare the list on disk with the skill actually loaded by the host if there is a listing tool. Distinguish between user, system and plugin cache skills. Specify specific space before adding new repo.

## Decisions and changes

- Verify current upstream README/manifest, deprecated status, existing dependencies and tools. The comprehensive list is just a clue.
- Two identical manifests do not prove duplicate skills: compare scripts, references and assets before removing. See references before removing old versions or aliases.
- Only edit/remove within user assigned scope; Do not manually write memory, change models, add services/providers or edit plugin cache. Let the runtime/plugin manager manage its part.
- For items that have grounds to be removed, create a source/target/reason manifest and keep the restored version outside the skill self-discovery folder. Do not overwrite the new version when restoring.

## Inspection and handover

Check metadata, dependency paths, versions loaded by host, and restore capabilities. Compare before/after with the same method. If a more in-depth static evaluation is needed, see [NVIDIA SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator); Static scores do not demonstrate task performance.

Separately report: changes have been applied, parts that need to be reopened, and parts that have not been verified. Only claims to improve speed/success rate after benchmarking representative tasks, same model, tools, permissions and pass criteria.
