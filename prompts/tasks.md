# Tasks Checklist — React Frontend for Spring Boot Beer Service

Note: Mark tasks as done by changing [ ] to [x]. Complete tasks in order of epics unless parallelization is explicitly noted.

## Epic 1 — Project Setup & Configuration
1.1 Create the React + TypeScript project under src/main/frontend
- [ ] Initialize Vite React TS app at src/main/frontend.
- [ ] Set package name to "junie-frontend".
- [ ] Verify `npm run dev` serves a Hello World app at http://localhost:5173.

1.2 Configure Vite for development and production
- [ ] Install and configure `@vitejs/plugin-react`.
- [ ] Create `vite.config.ts` with:
  - [ ] Dev proxy: proxy `/api` to `http://localhost:8080`.
  - [ ] Build output: `build.outDir` -> `../resources/static` and `base` -> `/`.
  - [ ] SPA history fallback enabled during dev.
- [ ] Add .env support and set `VITE_API_BASE=/api/v1`.
- [ ] Verify: dev proxy works; prod build outputs assets to `src/main/resources/static`.

1.3 Install and configure Tailwind, Radix, shadcn/ui
- [ ] Install Tailwind CSS v4, PostCSS, Autoprefixer.
- [ ] Run Tailwind init and configure content scanning.
- [ ] Initialize shadcn-ui; set components dir to `src/components/ui`.
- [ ] Add base shadcn components: button, input, table, dialog, pagination, card, form.
- [ ] Install Radix primitives used by shadcn (dialog, dropdown, etc.).
- [ ] Verify: sample page renders shadcn Button and Input with Tailwind styles.

1.4 Code quality: ESLint and Prettier
- [ ] Add ESLint with React and Hooks plugins.
- [ ] Add Prettier and `eslint-config-prettier`.
- [ ] Create `.eslintrc.cjs` and `.prettierrc`.
- [ ] Add npm scripts: `lint`, `format`.
- [ ] Verify: `npm run lint` passes; `npm run format` works.

1.5 Project structure and base scaffolding
- [ ] Create directories: `src/routes`, `src/components`, `src/hooks`, `src/services`, `src/lib`.
- [ ] Add initial App shell and layout placeholders (Header, Sidebar, Main).
- [ ] Verify: App renders with layout frame and Outlet route placeholder.

## Epic 2 — API Integration
2.1 Generate TypeScript API types and client from OpenAPI
- [ ] Add dev dependency: `openapi-typescript-codegen`.
- [ ] Add npm script `generate:api` using `openapi/openapi/openapi.yaml`.
- [ ] Generate client into `src/lib/api` (core, models, services).
- [ ] Verify: types/services compile with the frontend.

2.2 Reusable Axios instance with global error handling
- [ ] Implement `src/lib/http.ts` with baseURL from `VITE_API_BASE` or `/api/v1`, timeout, and response interceptor to unwrap ProblemDetails.
- [ ] Configure generated client to use the axios instance (generator options or per-call config).
- [ ] Verify: Network/ProblemDetails errors logged with friendly messages.

2.3 Service modules per resource (thin wrappers)
- [ ] Implement services: `src/services/beers.ts`, `src/services/customers.ts`, `src/services/orders.ts`, `src/services/shipments.ts` using generated client.
- [ ] Ensure CRUD functions map DTOs and query params consistently.
- [ ] Verify: Example calls from a page successfully fetch data from backend.

## Epic 3 — Build Process Integration
3.1 Configure frontend-maven-plugin in pom.xml
- [ ] Add plugin with `workingDirectory=src/main/frontend`, using Node/npm versions from requirements.md.
- [ ] Configure executions during `generate-resources`: `npm ci`, `npm run build`.
- [ ] Verify: `mvn -q -DskipTests package` produces static assets in the JAR.

3.2 Configure maven-clean-plugin to clean static assets
- [ ] Add fileset for `src/main/resources/static` to `maven-clean-plugin`.
- [ ] Verify: `mvn clean` removes Vite build output from static folder.

3.3 Document developer workflow in README/guidelines
- [ ] Add section summarizing dev and build commands: `npm run dev`, `mvn spring-boot:run`, `mvn clean package`.
- [ ] Verify: Docs enable a developer to run and build full app.

## Epic 4 — Routing & Reusable Components
4.1 App routing with React Router
- [ ] Configure `BrowserRouter` with nested routes: `/`, `/beers`, `/beers/:id`, `/customers`, `/orders`, `/orders/:id`, `/orders/:orderId/shipments`, `/shipments/:id`.
- [ ] Provide a `NotFound` route and error boundary.
- [ ] Verify: Navigating routes updates URL and renders placeholders.

4.2 Layout and navigation
- [ ] Build top navigation or sidebar using shadcn components.
- [ ] Add active link styles and responsive behavior.
- [ ] Verify: Users can switch sections without full reloads.

4.3 Reusable UI primitives
- [ ] Build: Table, Pagination, ConfirmDialog, FormField/Input, Select, DatePicker wrappers using shadcn.
- [ ] Provide `Loading` and `EmptyState` components.
- [ ] Verify: Reusables import and render with minimal props.

## Epic 5 — Feature Implementation: Beers
5.1 List Beers with paging and filters
- [ ] Create `useBeers` hook to call `GET /beers` with `page`, `size`, `beerName`, `beerStyle`.
- [ ] Render table with columns: name, style, price, qty, actions.
- [ ] Add filter inputs with debounce; wire pagination to Spring Page fields.
- [ ] Verify: Filters and paging work; API calls include correct query params.

5.2 Beer details view
- [ ] Create `BeerDetails` page loading `GET /beers/{id}`; display full DTO including description.
- [ ] Handle missing id with friendly 404 state using ProblemDetails.
- [ ] Verify: Navigating to a beer id shows details correctly.

5.3 Create Beer
- [ ] Create `BeerForm` with client-side validation mirroring server rules.
- [ ] Call `POST /beers`; on success, navigate to list/details and toast success.
- [ ] Verify: Creation persists and appears in the list; invalid input shows field errors.

5.4 Update Beer
- [ ] Reuse `BeerForm` for edit; load initial data; call `PUT /beers/{id}`.
- [ ] Verify: Update persists and details reflect changes.

5.5 Delete Beer
- [ ] Add Delete action with `ConfirmDialog`; call `DELETE /beers/{id}` and refresh list.
- [ ] Verify: Deleted beer is removed; 404 errors handled.

5.6 Patch Beer (quantity/name/description)
- [ ] Add lightweight PATCH form using `PATCH /beers/{id}` with `BeerPatch` payload.
- [ ] Verify: Partial update changes selected fields; server returns updated resource.

## Epic 6 — Feature Implementation: Customers
6.1 List Customers
- [ ] Call `GET /customers` and render table with essential fields.
- [ ] Verify: All customers render; empty state handled.

6.2 Customer details
- [ ] Load `GET /customers/{id}`; show full details.
- [ ] Verify: Missing record shows 404 ProblemDetails.

6.3 Create Customer
- [ ] Build `CustomerForm` with required fields per DTO; `POST /customers`.
- [ ] Verify: Success navigates to details or list; validation errors mapped.

6.4 Update Customer
- [ ] Load data; `PUT /customers/{id}`.
- [ ] Verify: Changes persist and reflect on details.

6.5 Delete Customer
- [ ] `ConfirmDialog`; `DELETE /customers/{id}`; refresh list.
- [ ] Verify: Row removed; errors surfaced nicely.

## Epic 7 — Feature Implementation: Beer Orders & Shipments
7.1 Orders list
- [ ] Call `GET /orders`; display columns: id, status, customer, created, lines count.
- [ ] Verify: Orders render; clicking navigates to details view.

7.2 Order details
- [ ] `GET /orders/{id}`; show lines, totals, and status; provide actions.
- [ ] Verify: Details page loads; 404 handled.

7.3 Create/Update Order
- [ ] Build create form: select customer, select beers and quantities; `POST /orders`.
- [ ] Add update for supported fields; skip if not in API.
- [ ] Verify: New order appears in list and navigates to its detail.

7.4 Manage Shipments
- [ ] In order detail, list shipments from `GET /orders/{orderId}/shipments`.
- [ ] Add Create Shipment form `POST /orders/{orderId}/shipments` with: shipmentDate, carrier, trackingNumber.
- [ ] Add shipment detail at `/shipments/{id}` with `PUT/DELETE`.
- [ ] Verify: Creating shipment shows in list; unique tracking error (409) presented; update/delete work.

## Epic 8 — Testing
8.1 Testing environment setup
- [ ] Configure Jest + ts-jest + jsdom; add `jest.config.ts`.
- [ ] Add Testing Library and `@testing-library/jest-dom`.
- [ ] Create an example render test for a component.
- [ ] Verify: `npm test` runs and passes sample test.

8.2 Unit tests: service modules and http client
- [ ] Mock axios; test service functions (success and error mapping) for beers and shipments.
- [ ] Verify: Coverage includes error-path assertions for ProblemDetails.

8.3 Hooks tests
- [ ] Test `useBeers` hook with mocked http; verify loading, success, error states, and cancel on unmount.
- [ ] Verify: Hook tests pass deterministically.

8.4 Component tests
- [ ] Test Beers list component: rendering, filter interaction, pagination behavior.
- [ ] Test forms (BeerForm, CustomerForm) for validation messages and submission.
- [ ] Verify: Critical components assert DOM content and user flows.

## Epic 9 — Production Readiness & DX
9.1 SPA fallback for deep links in Spring Boot
- [ ] Add `FrontendForwardingConfig` in backend to forward unknown non-API paths to `index.html`.
- [ ] Verify: Direct hits to `/beers` or `/orders/123` serve `index.html` and client routing takes over.

9.2 Docs and guidelines update
- [ ] Update `.junie/guidelines.md` with: project structure, dev commands, OpenAPI client generation, build steps, and test commands.
- [ ] Verify: Section is accurate and cross-references `requirements.md`.

9.3 Developer onboarding checklist
- [ ] Document Node/npm versions; add `nvm use` note.
- [ ] Add Redocly workflows note for spec validation/bundling.
- [ ] Verify: New devs can set up and run backend + frontend in under 15 minutes.

## Dependencies & Sequencing Notes
- [ ] Ensure Epics 1–3 complete in order before proceeding.
- [ ] Start Epics 4–7 in parallel after routing and UI primitives are ready.
- [ ] Validate OpenAPI before client generation: `cd openapi && npm test`.
- [ ] Add SPA fallback (9.1) before deploying a bundled JAR.
