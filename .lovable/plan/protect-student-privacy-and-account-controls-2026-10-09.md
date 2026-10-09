# Protect student privacy and account controls

## What will change
- Add an account page with email sign-up/sign-in and an age choice: 18+, or under 18 with a parent/guardian agreement checkbox. Do not ask for a birth date.
- Keep assessment answers, free-text reflections, chat history, check-ins, and roadmap ticks on the student's device. Remove the student's name from assessments and stop saving personal details that are not needed.
- Record only the signed-in account's age band and guardian-confirmation timestamp, with owner-only database access. Do not add advertising, analytics, tracking, or data sales.
- Add a plain-English Privacy Notice, link it in the footer and account creation, and add a signed-in “Delete my account and data” action that deletes the account and its privacy record and clears this app's local saved data.
- Clearly disclose that chat messages and the selected assessment summary are sent to the AI service to generate a reply; avoid sending the student's name and keep chat history unsaved.

## Technical details
- Use Lovable Cloud Auth and a minimal account-acknowledgement table protected by row-level security; do not move assessment or progress data into the cloud.
- Enforce owner-only policies for all acknowledgement reads/writes/deletes. Account deletion will verify the signed-in identity server-side before deleting the account.
- Verify public privacy/account pages, age/guardian form behavior, ownership policies, and deletion behavior as far as the available signed-in test session allows. Report any path that cannot be tested end-to-end.
