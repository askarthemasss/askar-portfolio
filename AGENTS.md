# Engineering guidance

This is a public Angular static portfolio, with plain HTML writing pages and automatic hosting on Cloudflare Pages (primary) and Vercel (mirror).

- Use Node 22.22.3+ within 22.x or 24.15.0+ within 24.x; npm >=10 and the committed lockfile. The pinned local default is in .nvmrc.
- Keep changes small and logically separate. Commit and push increments; use a pull request, exact-head CI and Codex review; resolve actionable findings before merging. Preserve individual commits with a normal merge.
- For app changes run `npm ci`, `npm run build`, `npm test -- --watch=false`, `npm run test:theme` and `npm run smoke:deployment -- --local`. Use targeted tests while developing. Distinguish the local static smoke from live hosting behavior.
- Add targeted regression tests for bug fixes. Preserve URLs, canonical metadata, real HTTP 404s, resume fallback, motion preferences and static prerendering. Update README when behavior or verification commands change.
- Do not add credentials, paid services, analytics, deployment scripts or hosting changes unless explicitly authorized. Public smoke checks should be read-only.
- Keep owner-requested work on its own branch; do not merge held work without the owner's decision.
