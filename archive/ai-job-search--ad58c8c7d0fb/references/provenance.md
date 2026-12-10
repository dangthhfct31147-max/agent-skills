# Source and adaptation

- Upstream: https://github.com/ai-job-search-dev/ai-job-search
- Commit checked: `83c788d779b74522bb346145ef675b984bf2d3f7`, master branch.
- Original Skill: `.claude/skills/job-application-assistant`; original framework_version 1.3.7.
- MIT License, Copyright (c) 2026 Mads Lorentzen; stay the same [LICENSE](../LICENSE).
- Personalization for Codex October 30, 2026 according to user request.

Keep the main idea: profile with source, appropriate assessment, CV/letter according to JD, export proof check, STAR interview and tracker to distinguish between writing/sending. Converted files 01–09 to Codex manual, removing allowed-tools/framework_version type Claude, .claude path and required slash commands. Do not import permissions, hooks, agents, or Claude configuration into the Codex.

Use Vietnamese communication language and confirmed coordination method. Update [REDACTED_PERSONAL_CONTEXT]. Keep your future study plans separate from your current admission status. Detailed personal information, specific roles and unknown foreign language abilities are still open. Do not keep the default Denmark, DKK, relocation ban, 2-page CV or LaTeX. Do not consider missing documents as failing recruitment conditions. Do not attach psychological tests or self-publish personal project data.

The three helpers posting_guard.py, page_decode.py and job_key.py were copied in whole bytes from tools/ in the above commit, using the Python standard library. The corresponding upstream tests are kept; Just change the tools path to scripts in the test to run on the installation. Do not package a commercial scraper or install Bun/TeX yourself.

The original and manifest checksum are saved in the installation delivery package. The installation is a personalized version: upstream updates need to compare diffs, keep a copy and run the test again; Do not git pull over the edited content, do not add auto-update, schedule or memory from installing this skill.

[REDACTED_PRIVATE_PROFILE_HISTORY]. assets/user-context.json only keeps the minimal context and active_profile.path so that the skill reads back the correct user data that was requested to be saved.
