# GymTrack

Phase 1 validates a React 19 and TypeScript dashboard on Cloudflare Pages. The read-only sample contains five exercises, 15 sets and 6,000 kg of planned volume. Filter by muscle and expand an exercise for its set breakdown. The summary always covers the whole workout.

## Run locally

Use Node 24, npm and Google Chrome for Playwright. From the repository root run

```sh
npm ci
npm run dev:cloudflare
```

Open http://127.0.0.1:8788 and look for Connected. Wrangler serves the Vite production build and the root functions directory. No account, secrets or storage bindings are needed. For hot reload, keep Wrangler running and run `npm run dev` in another terminal. Vite proxies /api to Wrangler. Restart Wrangler to rebuild production assets.

- [GET /api/health](http://127.0.0.1:8788/api/health) returns status, service and a UTC timestamp.
- [GET /api/workouts](http://127.0.0.1:8788/api/workouts) returns source and workouts. Each exercise has id, muscle, machine, weight in kg, reps and sets.

## Check the build

```sh
npm run lint
npm run build
npm test
```

The build type-checks the client, Functions and tests. Playwright starts Wrangler or reuses port 8788. Stop stale servers first. GitHub Actions runs the same checks on pushes and pull requests.

## Install and test offline

Use the production build on localhost, loopback or HTTPS. Visit online, wait for Connected and refresh once after service worker activation. Use the browser install option or Add to Home Screen. Disconnect and reload. The app shell and previously fetched sample remain available. A failed health check displays Offline when exercise data is available. The service worker uses network-first caching only for the public workout endpoint. Clearing site data removes the cached sample. No edits, personal data or synchronization are supported.

## Deploy with GitHub and Cloudflare Pages

1. Create an empty GitHub repository. Review the staged files, commit and push main.

```sh
git diff --cached --stat
git commit -m "Build GymTrack dashboard and validate Cloudflare Pages Functions"
git remote add origin https://github.com/YOUR_USERNAME/gym-track.git
git push -u origin main
```

2. In Workers & Pages create a Pages project named gym-track and connect the repository. Select main for production, the repository root, React (Vite), build command `npm run build`, output `dist` and NODE_VERSION set to 24. Keep the Free plan. No D1, R2 or other bindings are needed.
3. Pages builds the site and deploys functions/api alongside it. Git integration handles deployments independently of the GitHub Actions checks. For an existing project and authenticated Wrangler session, `npm run deploy` performs a manual deployment. Align the project name in wrangler.jsonc and the deploy script if it differs.
4. On the assigned HTTPS URL check both API paths, Connected, muscle filters and an offline reload. Confirm the service worker is active in browser developer tools.

Only /api/* invokes Functions through public/_routes.json. A dashboard load or refresh makes two API requests. Monitor shared Workers Free usage in Cloudflare. See [Pages pricing](https://developers.cloudflare.com/pages/functions/pricing/) and [build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/).

## Layout

- src contains the dashboard, Tailwind theme and local UI components.
- shared/workout.ts defines the client and server contract.
- functions/api owns the static data and health response.
- vite.config.ts configures the PWA, Tailwind and local proxy.
- tests exercises the real Pages runtime in Chrome.

See AGENTS.md for development conventions. Review the scoped glob override when upgrading Workbox.
