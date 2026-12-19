# Career Nexs: brighter design and security

## Goal
Make the site feel colorful and welcoming to students while fixing verified security issues and clearly reporting anything that remains unverified. No promise can make a website impossible to hack.

## Plan
1. Check the current app, Cloud access rules, public chat, report generation, secrets exposure, response protections and production dependencies; mark anything I cannot verify.
2. Fix the three confirmed scan warnings: prevent callers from rewriting Nexs Talk's trusted instructions or impersonating its replies, and safely display text in career reports so it cannot run as code.
3. Test those protections with forged chat roles and crafted report text. Address other confirmed issues only when the fix preserves the existing student experience; do not add a sign-in gate without approval.
4. Change colors only: use a light, calm base with several lively accents, keeping the existing layout, wording, options and actions.
5. Recheck the app and security scans; report each issue as fixed, open or NOT VERIFIED, and explain what you control versus what Lovable and Google control, including what a custom domain or Play Store listing does not transfer.

## Technical details
No database or access-model change is assumed. If per-user limits require sign-in or additional student data, stop and ask before making that change. Verify fixes with focused security tests, typecheck/build results and desktop/mobile preview checks.
