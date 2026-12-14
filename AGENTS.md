# GymTrack development

- Keep Phase 1 public and read-only. Use synthetic data only. Defer authentication, D1, R2 and Dexie until separately scoped. Never commit credentials or local Wrangler state.
- Keep the React UI in src, reusable shadcn-style primitives in src/components/ui and domain components in src/components. Use TypeScript, Tailwind and the theme tokens in src/style.css. Preserve mobile layouts, keyboard access and explicit loading, error and offline states.
- Keep same-origin GET handlers in functions/api. Share types through shared without importing server data into the client. Preserve the JSON contracts and use kilograms. Derive totals from the complete workout, even when filtered.
- Limit Pages Functions invocation to /api/* through public/_routes.json. Save JSON as UTF-8 without BOM. Keep health network-only. Cache only public sample data and static assets. Remove the sample cache and revisit privacy before introducing personal records.
- Use Node 24 and npm ci. Run npm run lint, npm run build and npm test in order. Stop old Wrangler instances before testing changed Functions. Test at mobile and desktop sizes. Check offline reload after an online visit.
- Keep the lockfile in Git. Review git diff --cached before committing. Never deploy or provision resources without explicit authorization.
