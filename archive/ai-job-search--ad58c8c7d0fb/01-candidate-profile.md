# Sourced profile

Sample data: [assets/profile.template.json](assets/profile.template.json). Personal orientation: [assets/user-context.json](assets/user-context.json), with date and user confirmation. Use as a background for the template, do not replace the profile. `active_profile.path` in context leads to a separate profile with photo feed, achievements and scoreboard. Prioritize modifications by confirmed users. [REDACTED_ACADEMIC_RECORD]. Do not consider the missing score as 0, calculate the total GPA yourself or change Foreign Language 1 to IELTS/CEFR. Read existing records first; keep any newer user modifications. If you don't have a profile, you can import from the specified CV, information pasted into chat or a few questions. Don't run Claude's /setup and don't force the user to complete an entire profile to do one small thing.

Separate four types:
- User confirms: can be included in CV within the allowed scope.
- There is supporting documentation/repo but individual role is unclear: contact needs confirmation.
- Inference: only used as questions/suggestions, not written as achievements.
- Unknown: null or undefined list, not converted to 0 or “not available”.

Each important claim needs source, user role, time and result. For AI-powered projects, distinguish between the user-designed/implemented part, the agent-supported part, and the deployed/tested part. Do not turn past tests, public benchmarks or demos into real product/user results.

The known context includes the Glucose_Care, LIFE RPG, and Klyfaro/FolderFlow projects. They are portfolio clues, not proof of title, employment experience, independent ownership, or specific expertise. Only read the corresponding repo/documentation when the task allows it; Do not make your code, health data, photos, or secrets publicly available.

Distinguishing current_education, planned_study and career_goal in user-context. Plan to study AI at [REDACTED_UNIVERSITY] is not proof of having been admitted or studying at [REDACTED_UNIVERSITY], has a degree or has the right to work at [REDACTED_TARGET_MARKET]. Do not give yourself the official name of the program, year of admission/graduation or scholarship. When academic status needs to be updated, ask for information about changes rather than inferring the passage of time.

Communication language is Vietnamese; Foreign language work qualifications, specific career role, starting schedule, remote/onsite, mobility and salary expectations still need to be confirmed. The target is locked in the user-context and does not need to be asked again.
