## Goals
- Start backend and frontend locally and verify the platform step by step
- Execute end-to-end authentication flows and audit auth page theming
- Validate workflows, pages, dashboards, backend APIs, and frontend components
- Fix issues found and deliver a readiness report with evidence and priorities

## Prerequisites
- Backend runs via `server/server.js` (routes at `server/server.js:58-69`, health `server/server.js:74-80`)
- Frontend axios base URL set to backend (`client/src/services/api.js:5-11`)
- `.env` ready in `server/` (JWT secret, `MONGODB_URI`, email/SMS keys); server supports degraded mode without DB (`server/server.js:93-125`)

## Phase 1: Start & Health
- Backend: install deps, run server, verify `GET /api/health` returns OK
- Frontend: install deps, run dev server, verify app loads and axios connects to backend
- Collect logs (startup, health responses) and screenshots

## Phase 2: Authentication Flows (E2E)
- Login: verify success, 401/403 handling, redirect by role (`client/src/pages/auth/Login.jsx:131-147`)
- Register: verify success and error cases (`server/src/routes/auth.js:7-11`, `client/src/context/AuthContext.js:202-229`)
- Forgot/Reset: test email and reset flow (`server/src/routes/auth.js:32-40`, `client/src/services/authService.js:69-90`)
- First-Login Password Change: test `requiresPasswordChange` path (`server/src/routes/auth.js:17-21`, `client/src/context/AuthContext.js:260-272`)
- Me/Change Password: test `GET /auth/me` and `POST /auth/change-password` (`server/src/routes/auth.js:22-31`)
- Optional auth: confirm public pages load (`server/src/middleware/auth.js:90-113`)

## Phase 3: Auth Page Theme Audit
- Review `client/src/pages/auth/*` for theme utilities vs hard-coded colors
- Validate `AuthCard` and inputs use `theme.css` variables (`client/src/styles/theme.css`)
- Dark/light toggle behavior via `ThemeContext` (`client/src/context/ThemeContext.js:31-35`)
- Document tokens mapping for background gradients (e.g., `Login.jsx:172-201, 331-337`)

## Phase 4: Global Themes
- Audit mixed Tailwind literals vs `theme-*` utilities (example: `client/src/pages/agent/AgentDashboard.jsx:373-477`)
- Align Tailwind `darkMode: 'class'` (`client/tailwind.config.js:3`) with `data-theme` approach; propose unified strategy

## Phase 5: Role Workflows
- Admin: approvals, user management, analytics (note mock data `client/src/pages/admin/AdminDashboard.jsx:20-45`)
- Agent/Landlord: properties, tenants, maintenance, payments, leases (`client/src/services/leaseService.js`, `server/src/routes/leaseApproval.js`)
- Employee: property and lease flows
- Tenant: dashboard, payments, maintenance, lease agreements

## Phase 6: Pages & Performance
- Validate layout wrappers (`client/src/layouts/*`) for consistency and responsiveness
- Run Lighthouse on Home, Login, Admin/Agent/Tenant dashboards (LCP, CLS, TTI)
- Crawl for broken links and missing assets

## Phase 7: Dashboards
- Verify widgets/charts; replace mocks with API where available
- Validate data refresh behavior and large dataset performance

## Phase 8: Backend Validation & Security
- Confirm route mounting includes `/api/leases` (mounted in `server/server.js:69`)
- JWT auth middleware correctness (`server/src/middleware/auth.js`) and central error handler (`server/src/middleware/errorHandler.js`)
- Response format consistency, rate-limit behavior, CORS

## Phase 9: Frontend QA
- Forms validation, error surfacing via axios interceptor (`client/src/services/api.js:27-95`)
- Cross-browser smoke tests per `client/package.json:41-52`

## Fix Strategy (Applied After Findings)
- Themes: replace hard-coded Tailwind colors with `theme.css` utilities; unify dark/light handling
- Auth pages: map gradient and fixed colors to design tokens; ensure consistent contrast
- Admin dashboard: replace mock data with endpoints or mark demo-only
- Route/API mismatches: adjust client services or server routes for parity

## Reporting
- Readiness report with pass/fail per component, issue details with code references, priorities (P0–P3), screenshots/logs, and remediation actions

## Success Criteria
- All auth flows pass with correct redirects
- Theme consistency and dark/light correctness across pages
- Dashboards functional with acceptable performance
- Backend endpoints secure/stable; frontend components validated