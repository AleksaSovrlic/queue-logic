# QueueLogic

QueueLogic is a TypeScript case study that models incoming service requests, scores them deterministically, and explains each priority decision through tested domain logic and a clear React dashboard.

**Live Demo:** https://queue-logic.vercel.app/  
**GitHub:** https://github.com/AleksaSovrlic/queue-logic

## Proof of work

QueueLogic is not a dashboard with filters as the main point. The dashboard is the review surface for a smaller engineering case study: model ambiguous incoming requests, score them with deterministic rules, explain each score, test the edge cases, and document the trade-offs.

The project is intentionally small so the important engineering choices are easy to inspect:

- explicit request and priority domain types,
- pure TypeScript decision logic in `src/domain/priorityEngine.ts`,
- explainable scoring reasons and recommended actions,
- behavior-focused tests in `src/domain/priorityEngine.test.ts`,
- React UI that consumes scored data in `src/components/Dashboard.tsx`,
- UI interaction coverage in `src/components/Dashboard.test.tsx`,
- static mock data only, with no backend or external services.

## Reviewer quick start

Start with these files:

- Scoring engine: `src/domain/priorityEngine.ts`
- Domain tests: `src/domain/priorityEngine.test.ts`
- Dashboard UI: `src/components/Dashboard.tsx`
- UI interaction tests: `src/components/Dashboard.test.tsx`

Run locally:

```bash
npm install
npm run dev
```

Run tests:

```bash
npm run test -- --run
```

Build:

```bash
npm run build
```

## What this is

QueueLogic is a static portfolio case study for service operations. It uses synthetic request data and a deterministic priority engine to calculate:

- score,
- priority level,
- human-readable reasons,
- recommended next action.

The product question is deliberately narrow: how can messy incoming work be modeled clearly enough that a reviewer can understand the score, inspect the reasons, and trust the tests around the edge cases?

## What this is not

This is not a healthcare product, medical diagnosis tool, clinical decision system, scheduling platform, or clone of any real product. It does not use real people, organizations, or sensitive data.

It does not include authentication, a backend server, a database, paid services, external AI APIs, or production integrations.

## What it demonstrates

- Clear TypeScript domain modeling.
- Named scoring constants instead of hidden magic numbers.
- Deterministic scoring with explainable output.
- Edge-case handling for stale requests, missing details, duplicate signals, overloaded capacity, invalid dates, and resolved work.
- React components that consume scored data rather than owning business rules.
- A restrained dashboard UI that makes the decision logic visible.
- Behavior-focused Vitest coverage for both domain logic and basic UI interactions.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Vitest
- React Testing Library

## Architecture

```text
src/
  domain/
    types.ts                Domain model and display labels
    priorityEngine.ts       Pure scoring and recommendation engine
    priorityEngine.test.ts  Unit tests for scoring behavior
  data/
    mockRequests.ts         Synthetic request data only
  components/
    Dashboard.tsx           Composition, filtering, and selection state
    Dashboard.test.tsx      UI rendering and interaction tests
    ReviewerGuide.tsx       Compact reviewer guidance strip
    SummaryCards.tsx        Queue metrics
    RequestList.tsx         Prioritized request list and empty state
    RequestDetail.tsx       Explanation and recommended action panel
    Filters.tsx             Priority/status/type filters
    PriorityBadge.tsx       Priority styling
    EngineeringNotes.tsx    Proof-of-work notes
  lib/
    dateUtils.ts            Date formatting helpers
```

The priority engine is framework-agnostic. React receives scored requests as data, which keeps the UI easy to change and the decision logic easy to test.

## Scoring logic overview

The scoring model is deterministic, transparent, and deliberately simple. Each request starts with a request-type baseline, then receives adjustments for:

- urgency,
- operational risk,
- request age,
- missing details,
- duplicate signal,
- operational capacity,
- current status.

Priority levels:

- `low`: 0-29
- `medium`: 30-54
- `high`: 55-79
- `critical`: 80-100

Important behavior:

- Urgent and high-risk requests score higher.
- Older unresolved requests are pulled back into review.
- Missing details increase visibility and recommend clarification.
- Duplicate signals recommend review before merging or closing.
- Overloaded capacity changes the recommended next action.
- Resolved requests are capped so they do not crowd active work.

## Testing strategy

The test suite focuses on behavior that matters to the product:

- high-risk urgent work becomes critical,
- low-risk admin work stays below high priority,
- old unresolved work escalates,
- missing details trigger clarification,
- duplicate signals trigger review,
- overloaded capacity changes the recommended action,
- high-urgency technical issues rank appropriately,
- resolved requests are capped,
- scoring is deterministic,
- invalid dates are handled safely,
- extreme scores are clamped,
- the dashboard renders core sections,
- filters can produce an empty state,
- selecting a request updates the explanation panel.

Tests avoid snapshots and implementation-detail assertions.

## Limitations

- The app uses static mock data only.
- Scores are demonstration rules, not validated operational policy.
- There is no persistence, audit log, authentication, backend, or realtime collaboration.
- Recommendations are operational prompts only; they do not claim production validity.
- The demo uses a fixed reference date so the portfolio fixture remains stable over time.

## Next steps

- Add a short calibration note explaining how scoring weights should be reviewed before any real use.
- Add a small accessibility checklist covering keyboard flow and contrast.
- Add optional synthetic CSV import/export for reviewer-created fixtures.
- Add component tests for reset-filter behavior and selected-state fallback.
- Deploy the static Vite build to Vercel after repository creation.

## AI-assisted workflow note

AI was used for ideation, edge-case exploration, refactoring support, documentation structure, and review assistance. Final implementation decisions, validation, and responsibility remained human-owned.
