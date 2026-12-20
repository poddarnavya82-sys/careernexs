# Career Nexs security hardening

## Goal
Fix verified app-level security problems, test the protections, and clearly list anything that cannot be confirmed. No website can be guaranteed impossible to hack.

## Plan
1. Review the current app's student-data handling, chat endpoint, report generation, access controls, secrets, response protections and dependencies. Separate verified results from NOT VERIFIED items.
2. Fix the three current scan warnings: keep Nexs Talk instructions server-controlled, prevent forged chatbot messages from steering replies, and stop career-report text from running as code.
3. Check other security gaps that can be fixed without changing the app's hosting, adding student data, or forcing sign-in. Use existing services where possible; do not add paid services or a sign-in gate without approval.
4. Add focused security tests, run the project checks, and repeat the security scans. Report remaining risks in a short Hinglish table.
5. Explain what stays under your control versus Lovable's, and what GitHub, a custom domain and Google Play do—and do not—transfer. Recommend migration only if you later choose full independence.

## Technical details
No hosting/backend migration, paid service, or database change is assumed. If a security fix requires a new sign-in flow, collecting more student data, or extra cost, pause for approval. Report platform-level controls as NOT VERIFIED when they cannot be independently checked.
