# Spring Boot Guidelines

## 1. Prefer Constructor Injection over Field/Setter Injection
* Declare all the mandatory dependencies as `final` fields and inject them through the constructor.
* Spring will auto-detect if there is only one constructor, no need to add `@Autowired` on the constructor.
* Avoid field/setter injection in production code.

**Explanation:**

* Making all the required dependencies as `final` fields and injecting them through constructor make sure that the object is always in a properly initialized state using the plain Java language feature itself. No need to rely on any framework-specific initialization mechanism.
* You can write unit tests without relying on reflection-based initialization or mocking.
* The constructor-based injection clearly communicates what are the dependencies of a class without having to look into the source code.
* Spring Boot provides extension points as builders such as `RestClient.Builder`, `ChatClient.Builder`, etc. Using constructor-injection, we can do the customization and initialize the actual dependency.

```java
@Service
public class OrderService {
   private final OrderRepository orderRepository;
   private final RestClient restClient;

   public OrderService(OrderRepository orderRepository, 
                       RestClient.Builder builder) {
       this.orderRepository = orderRepository;
       this.restClient = builder
               .baseUrl("http://catalog-service.com")
               .requestInterceptor(new ClientCredentialTokenInterceptor())
               .build();
   }

   //... methods
}
```

## 2. Prefer package-private over public for Spring components
* Declare Controllers, their request-handling methods, `@Configuration` classes and `@Bean` methods with default (package-private) visibility whenever possible. There's no obligation to make everything `public`.

**Explanation:**

* Keeping classes and methods package-private reinforces encapsulation and abstraction by hiding implementation details from the rest of your application.
* Spring Boot's classpath scanning will still detect and invoke package-private components (for example, invoking your `@Bean` methods or controller handlers), so you can safely restrict visibility to only what clients truly need. This approach confines your internal APIs to a single package while still allowing the framework to wire up beans and handle HTTP requests.

## 3. Organize Configuration with Typed Properties
* Group application-specific configuration properties with a common prefix in `application.properties` or `.yml`.
* Bind them to `@ConfigurationProperties` classes with validation annotations so that the application will fail fast if the configuration is invalid.
* Prefer environment variables instead of profiles for passing different configuration properties for different environments.

**Explanation:**

* By grouping and binding configuration in a single `@ConfigurationProperties` bean, you centralize both the property names and their validation rules.
  In contrast, using `@Value("${…}")` across many components forces you to update each injection point whenever a key or validation requirement changes.
* Overusing profiles to customize the application configuration may lead to unexpected issues due to the order of profiles specified.
  As you can enable multiple profiles with different combinations, making sense of the effective application configuration becomes tricky.

## 4. Define Clear Transaction Boundaries
* Define each Service-layer method as a transactional unit.
* Annotate query-only methods with `@Transactional(readOnly = true)`.
* Annotate data-modifying methods with `@Transactional`.
* Limit the code inside each transaction to the smallest necessary scope.

**Explanation:**

* **Single Unit of Work:** Group all database operations for a given use case into one atomic unit, which in Spring Boot is typically a `@Service` annotated class method. This ensures that either all operations succeed or none do.
* **Connection Reuse:** A `@Transactional` method runs on a single database connection for its entire scope, avoiding the overhead of acquiring and returning connections from the connection pool for each operation.
* **Read-only Optimizations:** Marking methods as `readOnly = true` disables unnecessary dirty-checking and flushes, improving performance for pure reads.
* **Reduced Contention:** Keeping transactions as brief as possible minimizes lock duration, lowering the chance of contention in high-traffic applications.

## 5. Disable Open Session in View Pattern
* While using Spring Data JPA, disable the Open Session in View filter by setting ` spring.jpa.open-in-view=false` in `application.properties/yml.`

**Explanation:**

* Open Session In View (OSIV) filter transparently enables loading the lazy associations while rendering the view or serializing JPA entities. This may lead to the N + 1 Select problem.
* Disabling OSIV forces you to fetch exactly the associations you need via fetch joins, entity graphs, or explicit queries, and hence you can avoid unexpected N + 1 selects and `LazyInitializationExceptions`.

## 6. Separate Web Layer from Persistence Layer
* Don't expose entities directly as responses in controllers.
* Define explicit request and response record (DTO) classes instead.
* Apply Jakarta Validation annotations on your request records to enforce input rules.

**Explanation:**

* Returning or binding directly to entities couples your public API to your database schema, making future changes riskier.
* DTOs let you clearly declare exactly which fields clients can send or receive, improving clarity and security.
* With dedicated DTOs per use case, you can annotate fields for validation without relying on complex validation groups.
* Use Java bean mapper libraries to simplify DTO conversions. Prefer MapStruct library that can generate bean mapper implementation at compile time so that there won't be runtime reflection overhead.

## 7. Follow REST API Design Principles
* **Versioned, resource-oriented URLs:** Structure your endpoints as `/api/v{version}/resources` (e.g. `/api/v1/orders`).
* **Consistent patterns for collections and sub-resources:** Keep URL conventions uniform (for example, `/posts` for posts collection and `/posts/{slug}/comments` for comments of a specific post).
* **Explicit HTTP status codes via ResponseEntity:** Use `ResponseEntity<T>` to return the correct status (e.g. 200 OK, 201 Created, 404 Not Found) along with the response body.
* Use pagination for collection resources that may contain an unbounded number of items.
* The JSON payload must use a JSON object as a top-level data structure to allow for future extension.
* Use snake_case or camelCase for JSON property names consistently.

**Explanation:**

* **Predictability and discoverability:** Adhering to well-known REST conventions makes your API intuitive. Clients can guess URLs and behaviors without extensive documentation.
* **Reliable client integrations:** Standardized URL structures, status codes, and headers enable consumers to build against your API with confidence, knowing exactly what each response will look like.
* For more comprehensive REST API Guidelines, please refer [Zalando RESTful API and Event Guidelines](https://opensource.zalando.com/restful-api-guidelines/).

## 8. Use Command Objects for Business Operations
* Create purpose-built command records (e.g., `CreateOrderCommand`) to wrap input data.
* Accept these commands in your service methods to drive creation or update workflows.

**Explanation:**

* Using the use-case specific Command and Query objects clearly communicates what input data is expected from the caller.
  Otherwise, the caller had to guess whether they should create and pass the unique key or created_date, or they will be generated by the server/database.

## 9. Centralize Exception Handling
* Define a global handler class annotated with `@ControllerAdvice` (or `@RestControllerAdvice` for REST APIs) using `@ExceptionHandler` methods to handle specific exceptions.
* Return consistent error responses. Consider using the ProblemDetails response format ([RFC 9457](https://www.rfc-editor.org/rfc/rfc9457)).

**Explanation:**

* We should always handle all possible exceptions and return a standard error response instead of throwing exceptions.
* It is better to centralize the exception handling in a `GlobalExceptionHandler` using `(Rest)ControllerAdvice` instead of duplicating the try/catch exception handling logic across the controllers.

## 10. Actuator
* Expose only essential actuator endpoints (such as `/health`, `/info`, `/metrics`) without requiring authentication. All the other actuator endpoints must be secured.

**Explanation:**

* Endpoints like `/actuator/health` and `/actuator/metrics` are critical for external health checks and metric collection (e.g., by Prometheus). Allowing these to be accessed anonymously ensures monitoring tools can function without extra credentials. All the remaining endpoints should be secured.
* In non-production environments (DEV, QA), you can expose additional actuator endpoints such as `/actuator/beans`, `/actuator/loggers` for debugging purpose.

## 11. Internationalization with ResourceBundles
* Externalize all user-facing text such as labels, prompts, and messages into ResourceBundles rather than embedding them in code.

**Explanation:**

* Hardcoded strings make it difficult to support multiple languages. By placing your labels, error messages, and other text in locale-specific ResourceBundle files, you can maintain separate translations for each language.
* At runtime, Spring can load the appropriate bundle based on the user's locale or a preference setting, making it simple to add new languages and switch between them dynamically.

## 12. Use Testcontainers for integration tests
* Spin up real services (databases, message brokers, etc.) in your integration tests to mirror production environments.

**Explanation:**

* Most of the modern applications use a wide range of technologies such as SQL/NoSQL databases, key-value stores, message brokers, etc. Instead of using in-memory variants or mocks, Testcontainers can spin up those dependencies as Docker containers and allow you to test using the same type of dependencies that you will use in the production. This reduces environment inconsistencies and increases confidence in your integration tests.
* Always use docker images with a specific version of the dependency that you are using in production instead of using the `latest` tag.

## 13. Use random port for integration tests
* When writing integration tests, start the application on a random available port to avoid port conflicts by annotating the test class with:

    ```java
    @SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
    ```

**Explanation:**

* **Avoid conflicts in CI/CD:** In your CI/CD environment, there can be multiple builds running in parallel on the same server/agent. In such cases, it is better to run the integration tests using a random available port rather than a fixed port to avoid port conflicts.

## 14. Logging
* **Use a proper logging framework.**  
  Never use `System.out.println()` for application logging. Rely on SLF4J (or a compatible abstraction) and your chosen backend (Logback, Log4j2, etc.).

* **Protect sensitive data.**  
  Ensure that no credentials, personal information, or other confidential details ever appear in log output.

* **Guard expensive log calls.**  
  When building verbose messages at `DEBUG` or `TRACE` level, especially those involving method calls or complex string concatenations, wrap them in a level check or use suppliers:

```java
if (logger.isDebugEnabled()) {
    logger.debug("Detailed state: {}", computeExpensiveDetails());
}

// using Supplier/Lambda expression
logger.atDebug()
	.setMessage("Detailed state: {}")
	.addArgument(() -> computeExpensiveDetails())
    .log();
```

**Explanation:**

* **Flexible verbosity control:** A logging framework lets you adjust what gets logged and where with the support for tuning log levels per environment (development, testing, production).

* **Rich contextual metadata:** Beyond the message itself, you can capture class/method names, thread IDs, process IDs, and any custom context via MDC, aiding diagnosis.

* **Multiple outputs and formats:** Direct logs to consoles, rolling files, databases, or remote systems, and choose formats like JSON for seamless ingestion into ELK, Loki, or other log-analysis tools.

* **Better tooling and analysis:** Structured logs and controlled log levels make it easier to filter noise, automate alerts, and visualize application behavior in real time.

## 15. Database Migrations with Flyway
* Use Flyway for versioned database schema migrations to ensure consistent database state across all environments.
* Place migration scripts in the default location: `src/main/resources/db/migration`.
* Follow the standard Flyway naming convention: `V{version}__{description}.sql` (e.g., `V1__create_tables.sql`, `V2__add_indexes.sql`).
* Keep migrations immutable once they've been applied to any environment.

**Explanation:**

* **Consistent database state:** Flyway tracks which migrations have been applied through its schema history table (default: `flyway_schema_history`), ensuring that each environment has the same database structure.
* **Automatic execution:** Spring Boot automatically detects and runs Flyway migrations on startup when the Flyway dependency is present in the classpath.
* **Version control:** The versioned migrations (`V` prefix) are applied in order based on their version number, allowing for a predictable and repeatable database evolution.
* **Naming convention:** The standard format `V{version}__{description}.sql` uses double underscores between version and description. The version can include dots for major/minor versioning (e.g., `V1.1`, `V2.0.1`).
* **Repeatable migrations:** For migrations that should be re-applied whenever their content changes (like views or stored procedures), use the `R__` prefix instead (e.g., `R__create_views.sql`).

## OpenAPI Documentation and Conventions

This project ships an OpenAPI 3.1 specification that documents the HTTP API.

- Location of the root spec: openapi/openapi/openapi.yaml
- Tooling: Redocly CLI (configured in openapi/package.json)

### File references and layout
The root specification composes the full API from smaller files using $ref:

- Path operations are kept under: openapi/openapi/paths/
  - Example references from openapi.yaml:
    - '/users/{username}': $ref: 'paths/users_{username}.yaml'
    - '/user': $ref: 'paths/user.yaml'
    - '/user/list': $ref: 'paths/user-status.yaml'
    - '/echo': $ref: 'paths/echo.yaml'
    - '/pathItem': $ref: 'paths/pathItem.yaml'
    - '/pathItemWithExamples': $ref: 'paths/pathItemWithExamples.yaml'

- Reusable components are kept under: openapi/openapi/components/
  - Schemas in components/schemas (e.g., components/schemas/User.yaml)
  - Headers in components/headers (e.g., components/headers/ExpiresAfter.yaml)
  - Responses in components/responses (e.g., components/responses/Problem.yaml)
  - Security schemes may be declared inline in openapi.yaml or split into files if desired.

### Path file naming conventions
Observed conventions in this repo for path operation files:

- Start with the path after the leading slash.
- Use hyphens to join literal path segments: '/user/list' -> paths/user-status.yaml (human-friendly alias for the list/status endpoint).
- Keep simple one-segment paths as-is: '/user' -> paths/user.yaml, '/echo' -> paths/echo.yaml.
- When a path parameter appears, keep the parameter in braces and use an underscore before it: '/users/{username}' -> paths/users_{username}.yaml.
- CamelCase segments keep their case: '/pathItemWithExamples' -> paths/pathItemWithExamples.yaml.

Notes:
- These names are chosen to be short and readable. They do not have to be a character-for-character transformation of the URL as long as they remain unique and the $ref in openapi.yaml points to the correct file.

### Component definitions
- Schemas: Define each data model as its own YAML under components/schemas and reference it with $ref where needed. Example: $ref: 'components/schemas/User.yaml'.
- Headers: Define reusable HTTP headers under components/headers and reference them from responses. Example: $ref: '../components/headers/ExpiresAfter.yaml'.
- Responses: Define common error or success shapes under components/responses (e.g., Problem.yaml) and reuse them across operations.
- Discriminators and polymorphism: The spec demonstrates anyOf with discriminator mapping in paths/user.yaml pointing to Admin.yaml and Basic.yaml schemas under components/schemas.

### Previewing and testing the OpenAPI spec
All OpenAPI-related npm scripts live under openapi/package.json and use Redocly CLI.

- Install dependencies (first time only):
  - In PowerShell, from the repository root:
    - cd .\openapi
    - npm ci    # or npm install

- Preview the docs locally (optional):
  - npm start

- Build a bundled spec (optional):
  - npm run build

- Test (lint) the OpenAPI specification:
  - npm test

The npm test command runs redocly lint, which validates the structure, $ref links, and style rules of the OpenAPI definition. Ensure it passes before committing changes to the API docs.

## Project structure and key paths
- Backend (Spring Boot): src/main/java, src/main/resources
- Frontend (React + Vite + TypeScript): src/main/frontend
  - App code: src/main/frontend/src
  - Generated API client (after generation): src/main/frontend/src/lib/api
- Static assets served in production: src/main/resources/static (built by Vite)
- OpenAPI spec and tooling: openapi/
- Tests:
  - Backend: src/test/java
  - Frontend: src/main/frontend (Jest + Testing Library)

## Developer commands (from repository root unless noted)
- Backend dev: ./mvnw spring-boot:run
- Frontend dev: cd src/main/frontend && npm ci && npm run dev (http://localhost:5173)
- Generate API client (frontend): cd src/main/frontend && npm run generate:api
- Lint/Format (frontend): cd src/main/frontend && npm run lint && npm run format
- Frontend tests: cd src/main/frontend && npm test
- OpenAPI lint/build: cd openapi && npm ci && npm test && npm run build
- Build full app (backend + frontend): ./mvnw clean package
- Clean static assets: ./mvnw clean

## Build integration (frontend-maven-plugin)
- The Maven build runs the frontend build during generate-resources using frontend-maven-plugin.
- Output is placed under src/main/resources/static and packaged into the JAR under BOOT-INF/classes/static.
- Ensure vite.config.ts has base:'/' and build.outDir '../resources/static'.

## Frontend OpenAPI client generation
- Tooling: openapi-typescript-codegen (dev dependency in frontend)
- Script: npm run generate:api (configured to read openapi/openapi/openapi.yaml and output to src/lib/api)
- After generation, services in src/services wrap the generated client for consistent usage.

## Node and npm versions
- Use Node.js 24.x and npm 11.x as per prompts/requirements.md (example: Node v24.8.0)
- Recommended: nvm use 24 (or specify exact) in development shells to avoid version drift.

## SPA deep link fallback
- Spring forwards unknown non-API routes (without a dot) to /index.html via FrontendForwardingController.
- Verify by hitting /beers or /orders/123 directly in the packaged app; the React router should render the correct page.

## Onboarding checklist (≤ 15 minutes)
1) Prereqs: Install JDK 21, Node 24.x (npm 11.x), Docker (for Testcontainers if applicable).
2) Clone repo and in repo root run: ./mvnw -q -DskipTests package (first build downloads dependencies).
3) In a new terminal: cd openapi && npm ci && npm test (lint spec), optional: npm run build.
4) Frontend: cd src/main/frontend && npm ci && npm run dev (dev server on 5173). Vite proxy forwards /api to :8080.
5) Backend dev: ./mvnw spring-boot:run (serves API at :8080). Visit http://localhost:5173.
6) Generate API types if needed: cd src/main/frontend && npm run generate:api.
7) Run frontend tests: cd src/main/frontend && npm test.
8) Build full app: from repo root, ./mvnw clean package; then run the JAR and validate deep links work.

Cross-reference: See prompts/requirements.md for detailed rationales, troubleshooting, and version pins.

#### Frontend Overview
- The project includes a React + TypeScript Single Page Application (SPA) under `src/main/frontend` built with Vite.
- In development, the SPA runs on `http://localhost:5173` and proxies API requests to the Spring Boot backend (`http://localhost:8080`).
- In production, the SPA is built into `src/main/resources/static` and is served by the same Spring Boot JAR as the API.

#### Project Structure (Backend + Frontend)
- Root
    - `pom.xml` — Maven build with `frontend-maven-plugin` integration
    - `openapi/` — OpenAPI spec and Redocly CLI scripts
        - `openapi/openapi.yaml` — root spec composing paths/components
        - `package.json` — `redocly` scripts (`start`, `test`, `build`)
    - `src/main/java/...` — Spring Boot application
    - `src/main/resources/static/` — production SPA build output (generated by Vite)
    - `src/main/frontend/` — React application (Vite project root)
        - `index.html` — SPA entry
        - `vite.config.ts` — Vite config with proxy and build outDir
        - `package.json` — scripts and dependencies
        - `src/`
            - `main.tsx`, `App.tsx`
            - `routes/` — page-level routes (e.g., `beers`, `customers`, `orders`, `shipments`)
            - `components/` — reusable UI (shadcn/ui wrappers, layout)
            - `hooks/` — data-fetching and UI logic hooks (e.g., `useBeers`)
            - `services/` — thin wrappers over generated API client per resource
            - `lib/` — cross-cutting utils such as `http.ts` (Axios) and `api` (generated client)

#### Required Tool Versions
- Node.js 24.x and npm 11.x (use `nvm` to pin exact versions in dev shells).
- JDK 21 (recommended) or JDK 17+ per Spring Boot setup.
- Maven 3.9+.

#### Local Development Workflow
- Backend (terminal 1):
    - `./mvnw spring-boot:run`
- Frontend (terminal 2):
    - `cd .\src\main\frontend`
    - `npm ci`
    - `npm run dev`
    - Open `http://localhost:5173`
- Notes:
    - Vite dev server proxies `/api` to `http://localhost:8080` to avoid CORS.
    - Configure the UI’s API base via `VITE_API_BASE` (default `/api/v1`).

#### Building the Full Application (JAR with UI)
- From repository root:
    - `./mvnw clean package`
- What happens:
    - Maven downloads Node/npm (via `frontend-maven-plugin`), installs frontend deps, builds the SPA, and places assets in `src/main/resources/static`.
    - Spring Boot JAR will contain the UI under `BOOT-INF/classes/static`.
- Run the packaged app:
    - `java -jar .\target\<your-app>.jar`
    - Open `http://localhost:8080`.

#### Testing the Frontend
- Location: `src/main/frontend`
- Commands:
    - `npm test` — run Jest tests (project uses `jest-environment-jsdom` and Testing Library)
    - `npm run test:watch` — watch mode
    - `npm run test:coverage` — coverage report
- Recommended:
    - Keep unit tests close to implementation (e.g., `ComponentName.test.tsx`).
    - Use Testing Library for DOM assertions and `@testing-library/user-event` for interactions.

#### Linting and Formatting
- Location: `src/main/frontend`
- Commands:
    - `npm run lint` — ESLint
    - `npm run format` — Prettier
- CI gate suggestion:
    - Ensure `lint` and `test` run on CI and block merges on failures.

#### OpenAPI Tooling and Client Generation
- Validate and bundle the API spec:
    - `cd .\openapi`
    - `npm ci`
    - `npm test` — Redocly lint
    - `npm run build` — optional, bundles to `openapi\dist\bundle.yaml`
- Generate TypeScript client (frontend):
    - `cd .\src\main\frontend`
    - `npm run generate:api`
    - Output: `src\lib\api` (`core`, `models`, `services`)
- Script (as configured):
    - `"generate:api": "openapi --input ../../../openapi/openapi/openapi.yaml --output ./src/lib/api --client axios --useUnionTypes true"`

#### SPA Deep-Link Fallback
- To support client-side routes on refresh (e.g., `/beers/123`), Spring forwards non-API paths to `index.html`.
- Implementation (summary): a `WebMvcConfigurer` adds view controllers to forward unknown non-asset, non-API paths to `/index.html`.

#### Environment Variables
- Frontend `.env` files (dev only):
    - Example `.env.local` in `src/main/frontend`:
        - `VITE_API_BASE=/api/v1`
- Usage in code:
    - `import.meta.env.VITE_API_BASE`

#### Vite Configuration Notes
- Dev proxy and history fallback enabled.
- Production build targets `../resources/static` and sets `base: '/'`.
- Example snippet:
```
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: true } },
    historyApiFallback: true,
  },
  build: { outDir: '../resources/static', emptyOutDir: true },
  base: '/',
})
```

#### Frontend Best Practices Used in This Codebase
- Type-safe API calls
    - Generated client from OpenAPI (`openapi-typescript-codegen`) provides typed `models` and `services`.
    - Central `http.ts` Axios instance sets `baseURL`, `timeout`, and a response interceptor that recognizes Spring `ProblemDetails` to log meaningful errors.
- Clear separation of concerns
    - `services/` thin wrappers over generated client; `hooks/` for data fetching (e.g., `useBeers`); `components/` for presentational/UI; `routes/` for page composition.
- Modern build tooling
    - Vite for fast HMR dev cycle; proxy avoids CORS headaches; production build integrated in Maven lifecycle.
- UI consistency with shadcn/ui
    - Reusable, accessible components built on Radix ensure consistency and predictable behavior.
- Code quality gates
    - ESLint + Prettier configured with scripts; encourages consistent style and catches common issues.
- Testing culture
    - Jest + Testing Library for unit/integration tests; `jsdom` environment mirrors browser APIs; watch and coverage scripts included.
- Environment-driven configuration
    - `VITE_API_BASE` for API base path enables different deploy contexts without code changes.
- SPA deep-link strategy
    - Server-side forwarding configured to support client-side routing in production.
- Pagination alignment with backend
    - UI uses Spring Page fields (`number`, `size`, `totalElements`, `totalPages`) and exposes `page`, `size` params in list views.
- Performance and UX niceties
    - Axios request cancellation via `AbortController` in hooks protects against race conditions when filters change.
    - Debounced filters recommended to limit network traffic.

#### Troubleshooting and Tips
- Frontend build fails during Maven package
    - Ensure Node/npm versions match plugin configuration; run `npm ci` manually in `src/main/frontend` to surface errors.
    - Verify `vite.config.ts` has `build.outDir = '../resources/static'` and `base = '/'`.
- 404 on refreshing a nested route in production
    - Confirm the SPA forwarding configuration is active and paths excluded for assets (css/js/img) and `/api`.
- API type mismatches
    - Run `cd openapi && npm test` to lint spec; re-generate client via `npm run generate:api`.
- CORS errors in dev
    - Make sure Vite proxy is configured for `/api` and the backend runs on `:8080`.

#### Quick Reference Commands
- Backend dev: `./mvnw spring-boot:run`
- Frontend dev: `cd src/main/frontend && npm ci && npm run dev`
- OpenAPI lint/build: `cd openapi && npm ci && npm test && npm run build`
- Generate API client: `cd src/main/frontend && npm run generate:api`
- Frontend tests: `cd src/main/frontend && npm test`
- Lint/format: `cd src/main/frontend && npm run lint && npm run format`
- Full build: `./mvnw clean package`

### Cross-Checks Against Repository Files
- `src/main/frontend/package.json` contains:
    - Scripts: `dev`, `build`, `preview`, `lint`, `format`, `test`, `test:watch`, `test:coverage`, `generate:api`.
    - Dependencies align with requirements (React 19.x, React Router 7.x, Axios, shadcn-related libs, ESLint/Prettier, Jest stack, Vite).
- `openapi/package.json` provides `redocly` scripts (`test` = lint, `build` = bundle) consistent with the OpenAPI workflow.