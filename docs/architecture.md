# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Replace placeholder cards with API-backed content for all four capabilities. Show accessible loading, empty, and error states, and request workout suggestions for the intended user. Run the frontend command; failures here point to rendering, request, or accessibility behavior.
- Logic tier decision:Implement activity and team creation with deliberate 4xx validation for malformed or missing references, compute activity points and timestamps, aggregate and rank leaderboard totals, and recommend workouts using the user's goal or recent activity. Unknown users should receive a deliberate 4xx. Run the API command; failures here point to endpoint behavior or response contracts.
- Data tier decision:Add required model fields and validation for users, teams, activities, and workouts, including an empty default for team members. Preserve the seed script's idempotency and unrelated records. Run the data-tier command; failures here point to schema, defaults, or seed behavior
- Activity tracking approach: No change
- Team management approach: No change
- Leaderboard approach: No change
- Workout suggestions approach: No change

## Recommended implementation order

Work from the data tier outward, keeping each change small and running its contract tests before moving to the next tier.

1. **Record implementation decisions above** before changing code. Keep data access in models/services, API behavior in routes/services, and rendering in React components.
2. **Complete the data tier.** Add required model fields and validation for users, teams, activities, and workouts, including an empty default for team members. Preserve the seed script's idempotency and unrelated records. Run the data-tier command; failures here point to schema, defaults, or seed behavior.
3. **Complete the logic tier.** Implement activity and team creation with deliberate 4xx validation for malformed or missing references, compute activity points and timestamps, aggregate and rank leaderboard totals, and recommend workouts using the user's goal or recent activity. Unknown users should receive a deliberate 4xx. Run the API command; failures here point to endpoint behavior or response contracts.
4. **Complete the presentation tier.** Replace placeholder cards with API-backed content for all four capabilities. Show accessible loading, empty, and error states, and request workout suggestions for the intended user. Run the frontend command; failures here point to rendering, request, or accessibility behavior.
5. **Verify the integrated result.** Re-run all three test commands and both build commands below. Fix failures in the tier that owns the behavior rather than moving data or presentation logic across boundaries.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
- API command: `npm run test:api --prefix octofit-tracker/backend`
- Frontend command: `npm test --prefix octofit-tracker/frontend`
- Backend build command: `npm run build --prefix octofit-tracker/backend`
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
