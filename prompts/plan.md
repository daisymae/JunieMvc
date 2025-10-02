Implementation Plan: React Frontend for Spring Boot Beer Service

Overview
- Goal: Build and integrate a React + TypeScript frontend (Vite) into this Spring Boot project, bundled into src/main/resources/static and served from the same JAR as the API.
- Source of truth: prompts/requirements.md and the project’s OpenAPI 3.1 spec under openapi/openapi/openapi.yaml.
- Delivery: A sequence of epics broken into user stories/tasks with acceptance criteria and notes.

Epic 1 — Project Setup & Configuration
Objective: Create a production-ready React app scaffold aligned with our repo and guidelines.

1.1 Create the React + TypeScript project under src/main/frontend
- Tasks:
  - Initialize Vite React TS app at src/main/frontend.
  - Set package name to junie-frontend.
- Acceptance:
  - Running `npm run dev` inside src/main/frontend boots a hello-world React app at http://localhost:5173.

1.2 Configure Vite for development and production
- Tasks:
  - Add @vitejs/plugin-react and a vite.config.ts that:
    - Proxies /api to http://localhost:8080.
    - Sets build.outDir to ../resources/static and base to '/'.
    - Enables SPA history fallback during dev.
  - Add .env support and reference VITE_API_BASE=/api/v1.
- Acceptance:
  - Dev: requests to /api/* are proxied to Spring Boot backend.
  - Prod build produces assets under src/main/resources/static and uses root base.

1.3 Install and configure Tailwind, Radix, shadcn/ui
- Tasks:
  - Install Tailwind v4, PostCSS, Autoprefixer; run tailwind init; configure content scanning.
  - Initialize shadcn-ui; choose component directory (e.g., src/components/ui) and add base components (button, input, table, dialog, pagination, card, form).
  - Install Radix primitives used by shadcn (dialog, dropdown, etc.).
- Acceptance:
  - A sample page renders shadcn Button and Input with Tailwind styles applied.

1.4 Code quality: ESLint and Prettier
- Tasks:
  - Add ESLint and relevant React/Hook plugins; add Prettier with eslint-config-prettier.
  - Provide .eslintrc.cjs and .prettierrc and scripts: lint, format.
- Acceptance:
  - `npm run lint` passes on the initial codebase; `npm run format` formats files without errors.

1.5 Project structure and base scaffolding
- Tasks:
  - Create directories: src/routes, src/components, src/hooks, src/services, src/lib.
  - Add initial App shell and layout placeholders (Header, Sidebar, Main).
- Acceptance:
  - App renders with visible layout frame and an Outlet route placeholder.

Epic 2 — API Integration
Objective: Type-safe client from OpenAPI with a reusable Axios instance and thin service modules.

2.1 Generate TypeScript API types and client from OpenAPI
- Tasks:
  - Add dev dependency: openapi-typescript-codegen.
  - Add NPM script `generate:api` pointing to openapi/openapi/openapi.yaml (or bundled dist/bundle.yaml if preferable).
  - Generate client into src/lib/api (core, models, services).
- Acceptance:
  - Types and services exist in src/lib/api and compile with the frontend.

2.2 Reusable Axios instance with global error handling
- Tasks:
  - Implement src/lib/http.ts with baseURL from VITE_API_BASE or '/api/v1', timeout, and response interceptor that unwraps ProblemDetails.
  - Configure generated client to use axios client (using generator options or per-call configuration).
- Acceptance:
  - Network errors surface a friendly message in console; ProblemDetails title/detail logged.

2.3 Service modules per resource (thin wrappers)
- Tasks:
  - Implement services for Beers, Customers, and Beer Orders using generated client: src/services/beers.ts, customers.ts, orders.ts, shipments.ts.
  - Each module exports CRUD functions that map DTOs and query params consistently.
- Acceptance:
  - Example calls from a page successfully fetch data from the running backend.

Epic 3 — Build Process Integration
Objective: Integrate the frontend build into the Maven lifecycle.

3.1 Configure frontend-maven-plugin in pom.xml
- Tasks:
  - Add the plugin with workingDirectory=src/main/frontend, node/npm versions from requirements.md.
  - Executions during generate-resources: npm ci, npm run build.
- Acceptance:
  - `mvn -q -DskipTests package` downloads Node/npm, installs deps, and produces static assets in the JAR.

3.2 Configure maven-clean-plugin to clean static assets
- Tasks:
  - Add fileset for src/main/resources/static to maven-clean-plugin.
- Acceptance:
  - `mvn clean` removes Vite build output from src/main/resources/static.

3.3 Document developer workflow in README/guidelines
- Tasks:
  - Add a section summarizing dev and build commands (npm run dev, mvn spring-boot:run, mvn clean package).
- Acceptance:
  - A developer can follow the documented flow to run and build the full app.

Epic 4 — Routing & Reusable Components
Objective: Establish routing and base UI primitives to build pages quickly.

4.1 App routing with React Router
- Tasks:
  - Configure BrowserRouter and nested routes: /, /beers, /beers/:id, /customers, /orders, /orders/:id, /orders/:orderId/shipments, /shipments/:id.
  - Provide a NotFound route and error boundary.
- Acceptance:
  - Navigating between routes updates URL and renders expected placeholders.

4.2 Layout and navigation
- Tasks:
  - Build a top navigation or sidebar with shadcn components.
  - Active link styles and responsive behavior.
- Acceptance:
  - Users can switch sections from the nav without full reloads.

4.3 Reusable UI primitives
- Tasks:
  - Build Table, Pagination, ConfirmDialog, FormField/Input, Select, DatePicker wrappers using shadcn.
  - Provide a Loading and EmptyState component.
- Acceptance:
  - Reusables imported by pages compile and render with minimal props.

Epic 5 — Feature Implementation: Beers
Objective: Implement Beers end-to-end pages aligned with backend pagination and filters.

5.1 List Beers with paging and filters
- Tasks:
  - Create useBeers hook to call GET /beers with page, size, beerName, beerStyle.
  - Render table with columns: name, style, price, qty, actions.
  - Add filter inputs and debounce; wire pagination controls based on Spring Page fields.
- Acceptance:
  - Changing filters updates the list; paging reflects totalPages/number; API calls include correct query params.

5.2 Beer details view
- Tasks:
  - Create BeerDetails page: loads GET /beers/{id}; show full DTO including description.
- Acceptance:
  - Navigating to a beer id shows details; missing id shows a friendly 404 state using ProblemDetails.

5.3 Create Beer
- Tasks:
  - Create BeerForm with validation (client-side mirrors server-side minimal rules).
  - Call POST /beers; on success navigate to list/details; toast success.
- Acceptance:
  - Successful creation persists and appears in the list; invalid input shows field errors.

5.4 Update Beer
- Tasks:
  - Reuse BeerForm for edit; load initial data; call PUT /beers/{id}.
- Acceptance:
  - Update persists and the details view reflects changes.

5.5 Delete Beer
- Tasks:
  - Add Delete action with ConfirmDialog; call DELETE /beers/{id} and refresh list.
- Acceptance:
  - Deleted beer disappears from the list; error shows if 404.

5.6 Patch Beer (quantity/name/description)
- Tasks:
  - Add light-weight PATCH form supported by backend PATCH /beers/{id} with BeerPatch payload.
- Acceptance:
  - Partial update changes selected fields only; server returns updated resource.

Epic 6 — Feature Implementation: Customers
Objective: Basic CRUD pages for Customers using DTOs.

6.1 List Customers
- Tasks:
  - Call GET /customers and render table with essential fields.
- Acceptance:
  - All customers render in a table; empty state handled.

6.2 Customer details
- Tasks:
  - Load GET /customers/{id}; show full details.
- Acceptance:
  - Details page renders; missing record shows 404 ProblemDetails.

6.3 Create Customer
- Tasks:
  - CustomerForm with required fields as per DTO; POST /customers.
- Acceptance:
  - Successful creation navigates to details or list; validation errors mapped to fields.

6.4 Update Customer
- Tasks:
  - Load data; PUT /customers/{id}.
- Acceptance:
  - Changes persist and reflect on details.

6.5 Delete Customer
- Tasks:
  - ConfirmDialog; DELETE /customers/{id}; refresh list.
- Acceptance:
  - Row removed; errors surfaced nicely.

Epic 7 — Feature Implementation: Beer Orders & Shipments
Objective: Order list, detail, create/update, and managing shipments.

7.1 Orders list
- Tasks:
  - Call GET /orders; display columns (id, status, customer, created, lines count).
- Acceptance:
  - Orders render with basic info; clicking navigates to details view.

7.2 Order details
- Tasks:
  - GET /orders/{id}; show lines and totals; show status; provide actions.
- Acceptance:
  - Details page loads; 404 handled.

7.3 Create/Update Order
- Tasks:
  - Build create form: select customer, select beers and quantities; POST /orders.
  - Update selected fields if supported; otherwise skip if not in API.
- Acceptance:
  - New order appears in list and navigates to its detail.

7.4 Manage Shipments
- Tasks:
  - Under order detail, integrate shipment list from GET /orders/{orderId}/shipments.
  - Add Create Shipment (POST /orders/{orderId}/shipments) form: shipmentDate, carrier, trackingNumber.
  - Link to shipment detail at /shipments/{id} with ability to update and delete (PUT/DELETE).
- Acceptance:
  - Creating a shipment shows in the list; unique tracking error (409) is presented; update/delete work.

Epic 8 — Testing
Objective: Establish reliable tests for services, hooks, and UI components.

8.1 Testing environment setup
- Tasks:
  - Configure Jest + ts-jest + jsdom; add jest.config.ts.
  - Add Testing Library and jest-dom; example render test for a component.
- Acceptance:
  - `npm test` runs and passes a sample test.

8.2 Unit tests: service modules and http client
- Tasks:
  - Mock axios; test service functions (success, error mapping) for beers and shipments.
- Acceptance:
  - Coverage includes error-path assertions for ProblemDetails.

8.3 Hooks tests
- Tasks:
  - Test useBeers hook with mocked http; verify it handles loading, success, and error states and cancels on unmount.
- Acceptance:
  - Hook tests pass and are deterministic.

8.4 Component tests
- Tasks:
  - Test Beers list component rendering, filter interaction, and pagination behavior.
  - Test forms (BeerForm, CustomerForm) for validation messages and submission.
- Acceptance:
  - Critical components have tests that assert DOM content and user flows.

Epic 9 — Production Readiness & DX
Objective: Polish, document, and ensure smooth DX.

9.1 SPA fallback for deep links in Spring Boot
- Tasks:
  - Add FrontendForwardingConfig in backend per requirements.md to forward unknown non-API paths to index.html.
- Acceptance:
  - Hitting /beers or /orders/123 directly in prod serves index.html and then client routing takes over.

9.2 Docs and guidelines update
- Tasks:
  - Update .junie/guidelines.md with: project structure, dev commands, OpenAPI client generation, build steps, and test commands.
- Acceptance:
  - New section present and accurate; cross-references requirements.md.

9.3 Developer onboarding checklist
- Tasks:
  - Document Node/npm versions; add `nvm use` note.
  - Note on Redocly workflows for spec validation/bundling.
- Acceptance:
  - New devs can set up and run both backend and frontend in <15 minutes.

Dependencies & Sequencing Notes
- Epics 1–3 must be completed in order; Epics 4–7 can proceed in parallel once routing and primitives (Epic 4) exist.
- API generation (2.1) depends on openapi being valid; optionally run `cd openapi && npm test` before generating.
- SPA fallback (9.1) should be added before deploying a bundled JAR.

Non-Goals/Out of Scope
- Authentication/authorization (explicitly excluded by requirements).
- CSS theming beyond basic Tailwind + shadcn defaults.

Deliverables Checklist
- src/main/frontend with working dev server and production build.
- pom.xml updated to run frontend build and clean static assets.
- Reusable Axios instance and generated API client under src/lib/api.
- Implemented pages:
  - Beers (list with filters/paging, details, create, update, delete, patch)
  - Customers (list, details, create, update, delete)
  - Orders (list, detail, create) and Shipments (list by order, create; shipment details, update, delete)
- Jest test suite for services, hooks, and key components.
- Updated .junie/guidelines.md with frontend commands and structure.

Milestones & Estimates (high-level)
- M1: Epics 1–3 (setup, API, build) — 2–3 days
- M2: Epics 4–5 (routing, beers feature) — 3–4 days
- M3: Epics 6–7 (customers, orders/shipments) — 3–5 days
- M4: Epic 8–9 (tests, polish, docs) — 2–3 days

Quality Gates
- OpenAPI lint passes: `cd openapi && npm test`.
- Frontend build green in Maven: `./mvnw clean package`.
- UI tests green: `npm test` in src/main/frontend.
- Manual e2e smoke: list beers, filter, create beer, patch beer, list orders, create shipment.
