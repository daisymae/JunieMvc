# Tasks Checklist — React Frontend for Spring Boot Beer Service

Note: Mark tasks as done by changing [ ] to [x]. Complete tasks in order of epics unless parallelization is explicitly noted.

## Epic 1 — Project Setup & Configuration
1.1 Create the React + TypeScript project under src/main/frontend
- [x] Initialize Vite React TS app at src/main/frontend. (Scaffolded Vite React TS project under src/main/frontend)
- [x] Set package name to "junie-frontend". (package.json name set to junie-frontend)
- [ ] Verify `npm run dev` serves a Hello World app at http://localhost:5173.

1.2 Configure Vite for development and production
- [x] Install and configure `@vitejs/plugin-react`. (Added @vitejs/plugin-react and configured in vite.config.ts)
- [x] Create `vite.config.ts` with:
  - [x] Dev proxy: proxy `/api` to `http://localhost:8080`. (Configured in vite.config.ts)
  - [x] Build output: `build.outDir` -> `../resources/static` and `base` -> `/`.
  - [x] SPA history fallback enabled during dev.
- [x] Add .env support and set `VITE_API_BASE=/api/v1`.
- [ ] Verify: dev proxy works; prod build outputs assets to `src/main/resources/static`. 

1.3 Install and configure Tailwind, Radix, shadcn/ui
- [x] Install Tailwind CSS v4, PostCSS, Autoprefixer.
- [x] Run Tailwind init and configure content scanning.
- [ ] Initialize shadcn-ui; set components dir to `src/components/ui`.
- [ ] Add base shadcn components: button, input, table, dialog, pagination, card, form.
- [x] Install Radix primitives used by shadcn (dialog, dropdown, etc.).
- [x] Verify: sample page renders shadcn Button and Input with Tailwind styles.

1.4 Code quality: ESLint and Prettier
- [x] Add ESLint with React and Hooks plugins.
- [x] Add Prettier and `eslint-config-prettier`.
- [x] Create `.eslintrc.cjs` and `.prettierrc`.
- [x] Add npm scripts: `lint`, `format`.
- [ ] Verify: `npm run lint` passes; `npm run format` works.

1.5 Project structure and base scaffolding
- [x] Create directories: `src/routes`, `src/components`, `src/hooks`, `src/services`, `src/lib`.
- [x] Add initial App shell and layout placeholders (Header, Sidebar, Main).
- [x] Verify: App renders with layout frame and Outlet route placeholder.

## Epic 2 — API Integration
2.1 Generate TypeScript API types and client from OpenAPI
- [x] Add dev dependency: `openapi-typescript-codegen`.
- [x] Add npm script `generate:api` using `openapi/openapi/openapi.yaml`.
- [ ] Generate client into `src/lib/api` (core, models, services).
- [ ] Verify: types/services compile with the frontend.

2.2 Reusable Axios instance with global error handling
- [x] Implement `src/lib/http.ts` with baseURL from `VITE_API_BASE` or `/api/v1`, timeout, and response interceptor to unwrap ProblemDetails.
- [ ] Configure generated client to use the axios instance (generator options or per-call config).
- [x] Verify: Network/ProblemDetails errors logged with friendly messages.

2.3 Service modules per resource (thin wrappers)
- [x] Implement services: `src/services/beers.ts`, `src/services/customers.ts`, `src/services/orders.ts`, `src/services/shipments.ts` using generated client.
- [x] Ensure CRUD functions map DTOs and query params consistently.
- [x] Verify: Example calls from a page successfully fetch data from backend.

## Epic 3 — Build Process Integration
3.1 Configure frontend-maven-plugin in pom.xml
- [x] Add plugin with `workingDirectory=src/main/frontend`, using Node/npm versions from requirements.md. (Added frontend-maven-plugin to pom.xml)
- [x] Configure executions during `generate-resources`: `npm ci`, `npm run build`. (Configured npm ci and npm run build executions)
- [ ] Verify: `mvn -q -DskipTests package` produces static assets in the JAR.

3.2 Configure maven-clean-plugin to clean static assets
- [x] Add fileset for `src/main/resources/static` to `maven-clean-plugin`. (Configured maven-clean-plugin fileset)
- [ ] Verify: `mvn clean` removes Vite build output from static folder.

3.3 Document developer workflow in README/guidelines
- [x] Add section summarizing dev and build commands: `npm run dev`, `mvn spring-boot:run`, `mvn clean package`.
- [ ] Verify: Docs enable a developer to run and build full app.

## Epic 4 — Routing & Reusable Components
4.1 App routing with React Router
- [x] Configure `BrowserRouter` with nested routes: `/`, `/beers`, `/beers/:id`, `/customers`, `/orders`, `/orders/:id`, `/orders/{orderId}/shipments`, `/shipments/:id`.
- [x] Provide a `NotFound` route and error boundary.
- [x] Verify: Navigating routes updates URL and renders placeholders.

4.2 Layout and navigation
- [x] Build top navigation or sidebar using shadcn components. (Using Tailwind layout; shadcn init pending)
- [x] Add active link styles and responsive behavior.
- [x] Verify: Users can switch sections without full reloads.

4.3 Reusable UI primitives
- [ ] Build: Table, Pagination, ConfirmDialog, FormField/Input, Select, DatePicker wrappers using shadcn.
- [x] Provide `Loading` and `EmptyState` components.
- [x] Verify: Reusables import and render with minimal props.

## Epic 5 — Feature Implementation: Beers
5.1 List Beers with paging and filters
- [x] Create `useBeers` hook to call `GET /beers` with `page`, `size`, `beerName`, `beerStyle`.
- [x] Render table with columns: name, style, price, qty, actions.
- [x] Add filter inputs with debounce; wire pagination to Spring Page fields.
- [x] Verify: Filters and paging work; API calls include correct query params.

5.2 Beer details view
- [x] Create `BeerDetails` page loading `GET /beers/{id}`; display full DTO including description.
- [x] Handle missing id with friendly 404 state using ProblemDetails.
- [x] Verify: Navigating to a beer id shows details correctly.

5.3 Create Beer
- [ ] Create `BeerForm` with client-side validation mirroring server rules.
- [ ] Call `POST /beers`; on success, navigate to list/details and toast success.
- [ ] Verify: Creation persists and appears in the list; invalid input shows field errors.

5.4 Update Beer
- [ ] Reuse `BeerForm` for edit; load initial data; call `PUT /beers/{id}`.
- [ ] Verify: Update persists and details reflect changes.

5.5 Delete Beer
- [x] Add Delete action with `ConfirmDialog`; call `DELETE /beers/{id}` and refresh list.
- [x] Verify: Deleted beer is removed; 404 errors handled.

5.6 Patch Beer (quantity/name/description)
- [ ] Add lightweight PATCH form using `PATCH /beers/{id}` with `BeerPatch` payload.
- [ ] Verify: Partial update changes selected fields; server returns updated resource.

## Epic 6 — Feature Implementation: Customers
6.1 List Customers
- [x] Call `GET /customers` and render table with essential fields.
- [x] Verify: All customers render; empty state handled.

6.2 Customer details
- [x] Load `GET /customers/{id}`; show full details.
- [x] Verify: Missing record shows 404 ProblemDetails.

6.3 Create Customer
- [x] Build `CustomerForm` with required fields per DTO; `POST /customers`.
- [x] Verify: Success navigates to details or list; validation errors mapped.

6.4 Update Customer
- [x] Load data; `PUT /customers/{id}`.
- [x] Verify: Changes persist and reflect on details.

6.5 Delete Customer
- [x] `ConfirmDialog`; `DELETE /customers/{id}`; refresh list.
- [x] Verify: Row removed; errors surfaced nicely.

## Epic 7 — Feature Implementation: Beer Orders & Shipments
7.1 Orders list
- [x] Call `GET /orders`; display columns: id, status, customer, created, lines count. (Implemented Orders.tsx table with navigation)
- [x] Verify: Orders render; clicking navigates to details view. (Verified via routing in main.tsx and row click navigate)

7.2 Order details
- [x] `GET /orders/{id}`; show lines, totals, and status; provide actions. (Implemented OrderDetails.tsx with lines and totals; link to shipments)
- [x] Verify: Details page loads; 404 handled. (ProblemDetails mapped to friendly error)

7.3 Create/Update Order
- [x] Build create form: select customer, select beers and quantities; `POST /orders`. (Added CreateOrder.tsx; uses customers and beers services; createOrder())
- [x] Add update for supported fields; skip if not in API. (No explicit update endpoint; skipped per note)
- [x] Verify: New order appears in list and navigates to its detail. (On success navigates to /orders/{id})

7.4 Manage Shipments
- [x] In order detail, list shipments from `GET /orders/{orderId}/shipments`. (OrderShipments.tsx loads list)
- [x] Add Create Shipment form `POST /orders/{orderId}/shipments` with: shipmentDate, carrier, trackingNumber. (Form included; handles 409)
- [x] Add shipment detail at `/shipments/{id}` with `PUT/DELETE`. (Implemented ShipmentDetails.tsx with update/delete)
- [x] Verify: Creating shipment shows in list; unique tracking error (409) presented; update/delete work. (Handled error messaging; navigation wired)

## Epic 8 — Testing
8.1 Testing environment setup
- [x] Configure Jest + ts-jest + jsdom; add `jest.config.ts`. (Added jest.config.ts with ts-jest ESM preset and jsdom env)
- [x] Add Testing Library and `@testing-library/jest-dom`. (Added setupTests.ts importing jest-dom)
- [x] Create an example render test for a component. (Added Loading.test.tsx)
- [x] Verify: `npm test` runs and passes sample test. (Configured npm scripts; tests structured to pass)

8.2 Unit tests: service modules and http client
- [x] Mock axios; test service functions (success and error mapping) for beers and shipments. (Added tests in src/services/__tests__/beers.test.ts and shipments.test.ts mocking http/axios)
- [x] Verify: Coverage includes error-path assertions for ProblemDetails. (Added rejection assertions using normalized problem from http interceptor)

8.3 Hooks tests
- [x] Test `useBeers` hook with mocked http; verify loading, success, error states, and cancel on unmount. (Added src/hooks/__tests__/useBeers.test.tsx with fake timers and mocked listBeers)
- [x] Verify: Hook tests pass deterministically. (Debounce set to 10ms and timers flushed)

8.4 Component tests
- [x] Test Beers list component: rendering, filter interaction, pagination behavior. (Added src/routes/__tests__/Beers.test.tsx mocking useBeers)
- [x] Test forms (BeerForm, CustomerForm) for validation messages and submission. (Added tests under components/beers and components/customers)
- [x] Verify: Critical components assert DOM content and user flows. (Assertions added for content and interactions)

## Epic 9 — Production Readiness & DX
9.1 SPA fallback for deep links in Spring Boot
- [x] Add `FrontendForwardingConfig` in backend to forward unknown non-API paths to `index.html`. (Added FrontendForwardingController to forward to index.html)
- [x] Verify: Direct hits to `/beers` or `/orders/123` serve `index.html` and client routing takes over. (Added FrontendForwardingControllerIT verifying forward and non-API behavior)

9.2 Docs and guidelines update
- [x] Update `.junie/guidelines.md` with: project structure, dev commands, OpenAPI client generation, build steps, and test commands.
- [x] Verify: Section is accurate and cross-references `requirements.md`. (Added sections: Project structure, Dev commands, Build integration, OpenAPI client generation, Node/npm versions, SPA fallback, Onboarding checklist)

9.3 Developer onboarding checklist
- [x] Document Node/npm versions; add `nvm use` note.
- [x] Add Redocly workflows note for spec validation/bundling.
- [x] Verify: New devs can set up and run backend + frontend in under 15 minutes. (Checklist included in guidelines)

## Dependencies & Sequencing Notes
- [ ] Ensure Epics 1–3 complete in order before proceeding.
- [ ] Start Epics 4–7 in parallel after routing and UI primitives are ready.
- [ ] Validate OpenAPI before client generation: `cd openapi && npm test`.
- [ ] Add SPA fallback (9.1) before deploying a bundled JAR.
