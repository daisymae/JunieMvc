Developer Guide: Adding a React Frontend to This Spring Boot Project

Goal
- Integrate a modern React + TypeScript UI into this Spring Boot codebase.
- Produce a single Maven build that bundles the React app into src/main/resources/static, so the resulting Spring Boot JAR serves the UI and API together.

What you’ll build
- A React app (Vite + TypeScript) located at src/main/frontend.
- UI kit: shadcn/ui on top of Radix, styled by Tailwind CSS.
- API access layer generated from our OpenAPI spec, plus small hand-written helpers.
- Dev experience: ESLint, Prettier, and a testing setup.
- Integrated build via frontend-maven-plugin.

Prerequisites
- Node.js 24.x and npm 11.x (align with the draft versions; use nvm if managing multiple versions).
- Java 17+ (per Spring Boot defaults in this repo).
- Git, Maven 3.9+.

1) Project layout and rationale
Place the frontend at src/main/frontend. Vite dev server runs from there. Vite build outputs to src/main/resources/static so Spring Boot serves index.html and assets from the root path in production.

Final layout (relevant parts):
- pom.xml
- openapi/
  - openapi/openapi.yaml (root spec; composed from paths and components)
  - package.json (Redocly CLI scripts)
- src/
  - main/java/... (Spring Boot backend)
  - main/resources/
    - static/            <- Vite production build output (dist)
  - main/frontend/       <- React UI source (Vite project root)
    - index.html
    - vite.config.ts
    - src/
      - main.tsx
      - App.tsx
      - routes/
      - components/
      - hooks/
      - services/
      - lib/

Why this layout?
- Keeps frontend sources separate from Java while allowing Maven and Spring Boot to package the UI seamlessly.
- Spring Boot serves static resources from classpath:/static by default, matching our production target.

2) Initialize the React + TypeScript app with Vite
From the repository root:
- mkdir -Force src\main\frontend
- cd src\main\frontend
- npm create vite@latest . -- --template react-ts
- npm pkg set name="junie-frontend"

Key files Vite generates:
- index.html: app entry in development and base of production build.
- src/main.tsx: bootstraps React.
- src/App.tsx: default root component.
- vite.config.ts: Vite configuration (we will customize for proxy and output).
- package.json: manage dependencies and scripts.

3) Install UI and tooling dependencies
Install the stack described in the draft, with a couple of pragmatic notes:
- shadcn/ui builds on Radix primitives and Tailwind; we’ll initialize Tailwind and shadcn first.
- Testing: Jest works, but Vitest integrates more naturally with Vite. The draft mentions Jest; below we show Jest, plus a short note for Vitest.

In src/main/frontend run:
- npm i react@19.1.1 react-dom@19.1.1 react-router-dom@7.6.3 axios@1.10.0 clsx@2.1.1 class-variance-authority@0.7.1 lucide-react@0.515.0
- npm i -D typescript@5.8.3 @types/react@19.1.1 @types/react-dom@19.1.1 @types/node@24.6.2
- npm i -D tailwindcss@4.1.10 postcss@8.5.5 autoprefixer@10.4.20 tailwind-merge@3.3.1 tw-animage-css@1.3.4
- npm i -D @radix-ui/react-dropdown-menu@^2 @radix-ui/react-dialog@^1
- npm i -D eslint eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks prettier
- npm i -D jest@30.0.0 @types/jest@29.5.14 @testing-library/react@16.3.0 @testing-library/jest-dom@6.6.3 jest-environment-jsdom ts-jest
- npm i -D vite@6.3.5 @vitejs/plugin-react@4.5.2
- Optional (alternative to Jest): npm i -D vitest jsdom @testing-library/user-event

Tailwind setup (v4):
- npx tailwindcss init -p
- Configure Tailwind v4 content scanning in tailwind.config.js and include shadcn paths when installed.

shadcn/ui initialization:
- npx shadcn-ui@latest init
- Choose Tailwind and desired config directory (e.g., src/components/ui).
- Example to add a component: npx shadcn-ui@latest add button card input table pagination

4) OpenAPI-driven types and API client generation
We already maintain an OpenAPI spec under openapi/openapi/openapi.yaml and a Redocly CLI setup.
We’ll generate TypeScript models and a fetch/axios client for type-safe calls.

Option A: openapi-typescript-codegen (axios-compatible client)
- In src/main/frontend: npm i -D openapi-typescript-codegen
- Add a frontend script in src/main/frontend/package.json:
  {
    "scripts": {
      "generate:api": "openapi --input ../../../../openapi/openapi/openapi.yaml --output src/lib/api --client axios"
    }
  }
- Or, if you prefer the bundled spec: first build spec in openapi package then point to openapi/dist/bundle.yaml.
  - From repo root: cd openapi && npm ci && npm run build
  - Then in frontend: openapi --input ../../../../openapi/dist/bundle.yaml --output src/lib/api --client axios

Generated output contains:
- src/lib/api/core/… (runtime)
- src/lib/api/models/… (types)
- src/lib/api/services/… (endpoints per tag)

Regenerate on OpenAPI updates: npm run generate:api

5) Vite configuration (dev and prod)
Edit src/main/frontend/vite.config.ts:
- Import defineConfig and react plugin.
- Dev server proxy to backend at http://localhost:8080 to avoid CORS and to reflect /api/v1 base.
- Build output to ../../resources/static (relative to src/main/frontend) and base set to '/'.
- Enable SPA history fallback for React Router (configure dev server and ensure production fallback, see step 10).

Example vite.config.ts:
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
    historyApiFallback: true,
  },
  build: {
    outDir: '../resources/static', // outputs next to index.html served by Spring Boot
    emptyOutDir: true,
  },
  base: '/',
}))

Environment variables:
- Create src/main/frontend/.env and .env.local for dev-only configuration. Example:
  VITE_API_BASE=/api/v1
- Use import.meta.env.VITE_API_BASE in code.

6) Maven integration to build the frontend
We’ll use frontend-maven-plugin to run npm install/build as part of Maven.

In pom.xml (root), under <build><plugins>, add:
<plugin>
  <groupId>com.github.eirslett</groupId>
  <artifactId>frontend-maven-plugin</artifactId>
  <version>1.15.1</version>
  <configuration>
    <workingDirectory>src/main/frontend</workingDirectory>
    <nodeVersion>v24.8.0</nodeVersion>
    <npmVersion>11.6.0</npmVersion>
  </configuration>
  <executions>
    <execution>
      <id>npm-ci</id>
      <goals><goal>install-node-and-npm</goal><goal>npm</goal></goals>
      <phase>generate-resources</phase>
      <configuration>
        <arguments>ci</arguments>
      </configuration>
    </execution>
    <execution>
      <id>npm-build</id>
      <goals><goal>npm</goal></goals>
      <phase>generate-resources</phase>
      <configuration>
        <arguments>run build</arguments>
      </configuration>
    </execution>
  </executions>
</plugin>

Also, ensure Maven Clean removes the static output so builds are repeatable:
<plugin>
  <artifactId>maven-clean-plugin</artifactId>
  <version>3.3.2</version>
  <configuration>
    <filesets>
      <fileset>
        <directory>src/main/resources/static</directory>
      </fileset>
    </filesets>
  </configuration>
</plugin>

7) Create a typed API layer and reusable Axios instance
- Configure a single Axios instance that uses the API base.
// src/main/frontend/src/lib/http.ts
import axios from 'axios'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api/v1',
  timeout: 15000,
})

http.interceptors.response.use(
  (r) => r,
  (error) => {
    // Expect Spring ProblemDetails for errors; unwrap useful info
    const pd = error?.response?.data
    if (pd?.title || pd?.detail) {
      console.error(`[API] ${pd.title ?? 'Error'}: ${pd.detail}`)
    }
    return Promise.reject(error)
  }
)

- Wire generated client to use axios instance (openapi-typescript-codegen supports custom axios config; otherwise pass baseURL and interceptors where you call services).

8) Implement pages and navigation (aligned with our backend)
Routes to cover core resources exposed in openapi/openapi/openapi.yaml:
- /beers (paged + filters beerName, beerStyle)
- /beers/:id (view/edit)
- /customers
- /orders
- /orders/:id
- /orders/:orderId/shipments
- /shipments/:id

Routing example (React Router):
// src/main/frontend/src/main.tsx
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import BeersPage from './routes/beers/BeersPage'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}> 
        <Route index element={<Navigate to="/beers" />} />
        <Route path="/beers" element={<BeersPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
)

App layout with shadcn/ui:
- Provide a Shell with header, sidebar, and content using shadcn components.
- Add a top-level error boundary.

9) Example: Beers list with paging and filters
Our API returns a Spring Page<T> JSON payload, per openapi/paths/beers.yaml:
{
  content: [...Beer],
  totalElements: number,
  totalPages: number,
  size: number,
  number: number,
  ...
}

Create a hook that encapsulates fetching and state:
// src/main/frontend/src/hooks/useBeers.ts
import { useEffect, useState } from 'react'
import { http } from '../lib/http'

type Page<T> = {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

type Beer = {
  id: number
  beerName: string
  beerStyle: string
  upc: string
  description?: string
  price: number
  quantityOnHand: number
}

export function useBeers(params: { page?: number; size?: number; beerName?: string; beerStyle?: string }) {
  const [data, setData] = useState<Page<Beer> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    const controller = new AbortController()
    async function run() {
      setLoading(true)
      setError(null)
      try {
        const res = await http.get<Page<Beer>>('/beers', {
          params,
          signal: controller.signal,
        })
        setData(res.data)
      } catch (e) {
        setError(e)
      } finally {
        setLoading(false)
      }
    }
    run()
    return () => controller.abort()
  }, [params.page, params.size, params.beerName, params.beerStyle])

  return { data, loading, error }
}

Beers page sketch with shadcn table + pagination controls that map to Spring Page fields.

10) SPA routing fallback (production)
Spring Boot serves static files from /static, but client-side routes (e.g., /beers/123) can 404 on direct refresh.
Add a simple WebMvcConfigurer to forward non-API, non-asset paths to index.html:
// src/main/java/.../web/FrontendForwardingConfig.java
@org.springframework.context.annotation.Configuration
class FrontendForwardingConfig implements org.springframework.web.servlet.config.annotation.WebMvcConfigurer {
  @Override
  public void addViewControllers(org.springframework.web.servlet.config.annotation.ViewControllerRegistry registry) {
    registry.addViewController("/{spring:(?!api|actuator|static|css|js|img|favicon\\.ico).*$}")
      .setViewName("forward:/index.html")
    ;
    registry.addViewController("/**/{spring:(?!api|actuator).*$}")
      .setViewName("forward:/index.html");
  }
}

Alternatively, use HashRouter during initial rollout to avoid server-side rewrites.

11) ESLint and Prettier
- Add config files in src/main/frontend:
  - .eslintrc.cjs
  - .prettierrc
- Add scripts to package.json:
  {
    "scripts": {
      "lint": "eslint \"src/**/*.{ts,tsx}\"",
      "format": "prettier --write ."
    }
  }

12) Testing
Using Jest per draft:
- Configure jest.config.ts with ts-jest and jsdom environment.
- Example test for a component that renders a beer name using React Testing Library.

Alternative with Vitest:
- Add to package.json: {
  "scripts": { "test": "vitest" }
}
- Create vitest.config.ts and use @testing-library/react + jsdom.

13) Running locally
Terminal 1 (backend):
- ./mvnw spring-boot:run

Terminal 2 (frontend dev server):
- cd src/main/frontend
- npm ci
- npm run dev
- Browse http://localhost:5173

The Vite proxy forwards /api to http://localhost:8080, so API calls just work. Use VITE_API_BASE=/api/v1 for the UI base path.

14) Building the full app
- From repo root: ./mvnw clean package
- Spring Boot will execute the frontend build (frontend-maven-plugin) and include the UI assets under static/ in the JAR.
- Run the app: java -jar target/*.jar and browse http://localhost:8080

15) API usage specifics for this project
- Base URL: /api/v1 per openapi/openapi/openapi.yaml servers.
- Beers list is paged and supports optional beerName and beerStyle filters. Respect page and size; the JSON payload exposes number (0-based), size, totalElements, totalPages.
- Errors: The backend uses ProblemDetails (RFC 7807 style). Parse title/detail and show user-friendly messages.
- Shipments: nested endpoints under /orders/{orderId}/shipments and item endpoints under /shipments/{id}.

16) CORS and security
- Do not implement authentication (per requirements). In dev, the Vite proxy removes the need for CORS changes.
- In prod, the UI is served from the same origin as the API, so CORS isn’t required.

17) Keep OpenAPI and UI in sync
- Before frontend work, optionally build the bundled spec for stricter validation:
  - cd openapi && npm ci && npm test && npm run build
- Generate the client/types in the frontend: npm run generate:api
- Commit generated code or re-generate in CI (choose one policy and document it).

18) Suggested scripts in src/main/frontend/package.json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --port 4173",
    "lint": "eslint \"src/**/*.{ts,tsx}\"",
    "format": "prettier --write .",
    "test": "jest",
    "generate:api": "openapi --input ../../../../openapi/openapi/openapi.yaml --output src/lib/api --client axios"
  }
}

19) Suggested initial UI pages
- Beers: list with paging/filter; add/create; edit; delete; patch quantity using PATCH endpoint.
- Customers: list and CRUD.
- Orders: list by status and detail view; ability to create shipments via /orders/{orderId}/shipments.
- Shipments: detail + delete.

20) Updating project guidelines (.junie/guidelines.md)
Plan to add a section with:
- Project structure including src/main/frontend.
- Commands:
  - Dev: npm run dev (frontend), ./mvnw spring-boot:run (backend)
  - Test UI: npm test
  - Lint/format: npm run lint / npm run format
  - Build full app: ./mvnw clean package
- OpenAPI:
  - Validate spec: cd openapi && npm test
  - Bundle spec: cd openapi && npm run build
  - Generate UI client types: cd src/main/frontend && npm run generate:api

Appendix: Troubleshooting
- White screen after deploying JAR: ensure vite.config.ts base:'/' and build.outDir '../resources/static'. Check that index.html exists in the JAR under BOOT-INF/classes/static.
- 404 on deep links: add FrontendForwardingConfig (step 10) or use HashRouter.
- Mixed content or wrong API base in prod: ensure VITE_API_BASE is '/api/v1' or leave it unset to default to same-origin '/api/v1'.
- Node download blocked in CI: pre-install Node in CI and set frontend-maven-plugin <installDirectory> to a cached path.
