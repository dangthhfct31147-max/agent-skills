# Form, tracker and results

## Application form

Separate draft reply from send action. Use contact and validation information, check character limits, required fields and formatting; Do not fill in haphazardly to pass validation. Questions about nationality, work authorization, sponsorship, salary, start date or legal commitment require facts. Do not check terms/consent or submit when the task only requires preparing an answer.

## Save status

If user needs tracking, use `.job-search/tracker.json` in the selected workspace, add ignore before saving in Git repo. Save canonical URL and requisition ID as identifier when available; helper job_key only supports names, does not guarantee that two requisitions with the same company/title are the same message. Check that the path name is in the workspace, do not use the entire company/JD name as a command or path.

Each record holds: id, company, role, source_url, requisition_id, status, updated_at, evidence, artifact_paths and notes. Status: discovered, shortlisted, drafted, applied, interviewed, offered, rejected, withdrawn, accepted. Use null for unknown fields; date according to Vietnam time and has a timezone. Only apply when there is proof of submission/submission; Accepted is a user decision, not an inference from the email offer. Update with ID, keep history and submitted versions, do not overwrite new documents on previously submitted documents.

## Follow-up and connector

Prepare follow-ups from known events and previously sent content, keeping it short and on the right channel. Do not send by default, add reminders or automation. If assigned to read Gmail, Calendar or sync Notion, discover the existing connector and handle the correct scope; State the email/event source for the update, don't guess from the title. Do not sync CV, contact/salary or tracker outside just because the service is connected.
