# Code audit and repair for CareerNexa

## What I checked

- Build log: no errors recorded.
- Typecheck: clean (no TypeScript errors).
- Runtime/console logs: empty — no crashes reported from your preview.
- Nexa chat endpoint: tested live with a real request — it replied correctly and streamed back text.
- Secret scan across all frontend and backend files: **no API key is hardcoded anywhere.** The only key used is `LOVABLE_API_KEY`, and it is already read from an environment variable inside the server-side chat handler (`src/routes/api/chat.ts`), never sent to the browser.
- Lint: 124 real failures, all code-formatting violations across 7 files.

So there is no leaked key to move. There are, however, genuine issues worth repairing.

## Bugs and weaknesses to fix

1. **Chat error replies can leak internal details.** When the AI service fails with an unexpected status, the handler pastes the raw upstream response body into the message shown to the student. Replace it with a clean, student-friendly message and log the technical detail server-side only.
2. **Rate limits are handled bluntly.** A "too many messages" response carries a `Retry-After` value that is currently ignored. Read it and tell the student exactly how many seconds to wait; retry once automatically after that wait before showing an error.
3. **Server errors are not retried.** A one-off upstream 5xx currently surfaces as a hard failure. Add a single bounded retry with a short backoff for 429/5xx only; 400/401/402/403 stay terminal, as they should.
4. **Abandoned streams keep running.** If the student switches chat mode or leaves the page mid-reply, the fetch keeps streaming into discarded state. Cancel the in-flight request on mode switch and on unmount.
5. **Empty-reply edge case.** If the model returns reasoning but no answer text, the chat shows an empty bubble path; make the fallback message reliable.
6. **124 lint/formatting failures** in `src/routes/api/chat.ts`, `assessment.tsx`, `chat.tsx`, `index.tsx`, `parents.tsx`, `relax.tsx`, `resources.tsx`, `results.tsx` — auto-fix all of them so the codebase stays clean and future errors are easy to spot.
7. **Streak edge case.** The daily-streak calculation counts a streak as alive if yesterday was checked in, which is correct, but the "best streak" calculation resets on duplicate/derived dates in some time zones. Harden both with a single shared day-difference helper.

## Verification before I finish

- Typecheck and lint both clean.
- Build log shows no errors.
- Live test of the chat endpoint in all four modes (mentor, listener, agent, 7-day coach) plus a forced-error path to confirm the friendly message appears.
- Browser pass over `/progress` to confirm check-in, streak grid, roadmap ticks and saved reports all behave.

## Technical notes

- Only `src/routes/api/chat.ts`, `src/routes/chat.tsx`, `src/lib/progress.ts` change in behaviour; the other files change in formatting only.
- No new dependencies, no database, no changes to the assessment scoring you already approved.
