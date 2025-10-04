# Jetbrains AI Prompts

Inspect the requirements document. Analyze for accuracy and completeness. Make recommendations for how we can improve
this document. Implement the improvements in a revised version.

-----------------------------
For a React project using Shadcn, inspect the technologies used. Are there any missing dependencies?

-----------------------------

What information is needed for the vite configuration?

-------------------------------

Suggest further improvements for the guide.

--------------------------
Can the Guide outline be improved?

---------------------------
Inspect the requirements.md file. Generate a prompt to create an implementation plan from this file.



# Junie Prompts
Inspect the file `prompts/requirements-prompt-draft.md`. use this file to create a developer guide to
implement a React front end for this project. update and improve this developer guide using the context of this project.
The guide should be organized into clear actionable steps.

Write the improved guide to `prompts/requirements.md`.

**THIS DID NOT WORK**
Analyze the `prompts/requirements.md` file and create a detailed plan for the improvements of this project.
Write the plan to `prompts/plan.md` file.


-------------------------------------
**Improved Prompt via Gemini**

Based on the file`prompts/requirements.md`, generate a detailed implementation plan for creating the React frontend for the Spring Boot Beer Service. `requirements.md`
The plan should be structured as a series of epics, with each epic broken down into smaller, actionable user stories or tasks. The goal is to create a clear roadmap for a development team to follow.
The implementation plan should cover the following key areas, as detailed in the requirements document:
1. **Project Setup & Configuration:**
    - Creating the initial React project with Vite and TypeScript.
    - Configuring Vite for development and production builds.
    - Setting up environment variables.
    - Installing and configuring all UI and utility libraries (Tailwind CSS, Shadcn, Radix, etc.).
    - Establishing code quality standards with ESLint and Prettier.

2. **API Integration:**
    - Generating TypeScript types and API client code from the OpenAPI specification.
    - Creating a reusable API service layer with Axios, including global error handling.
    - Implementing service modules for each resource (Beers, Customers, Beer Orders).

3. **Build Process Integration:**
    - Configuring the `frontend-maven-plugin` in the `pom.xml` to integrate the frontend build process with the main Maven lifecycle (installing dependencies, building, and testing).
    - Configuring the `maven-clean-plugin` to handle cleanup of generated frontend assets.

4. **Component Development & Routing:**
    - Setting up the main application routing using React Router.
    - Developing a set of reusable UI components based on Shadcn for forms, tables, dialogs, and navigation.
    - Creating pages/views for each primary feature.

5. **Feature Implementation (per resource):**
    - For **Beers**, create components for:
        - Listing all beers with filtering and pagination.
        - Viewing beer details.
        - Creating, updating, and deleting beers.

    - For **Customers**, create components for:
        - Listing all customers.
        - Viewing customer details.
        - Creating, updating, and deleting customers.

    - For **Beer Orders**, create components for:
        - Listing all orders.
        - Viewing order details.
        - Creating and updating orders.
        - Managing order shipments.

6. **Testing:**
    - Setting up the testing environment with Jest and React Testing Library.
    - Writing unit and integration tests for components and services.

Please ensure the plan is logical, sequential, and provides enough detail for developers to understand the scope of each task.

Write the plan to `prompts/plan.md` file.

--------------------------------------

Create a detailed enumerated task list according to the suggested enhancements plan in
`prompts/plan.md` Task items should have a placeholder [ ] for marking as done [x] upon task completion.
Write the task list to `prompts/tasks.md` file.

-------------------------------------

Complete the task list `prompts/tasks.md`. Use information from `prompts/requirements.md` and `prompts/plan.md` for additional context when completing the tasks.

Implement the tasks in the task list. Focus on completing the tasks in order. Mark the task complete as it is done
using [x]. As each step is completed, it is very important to update the task list mark and the task as done [x].


-------------------------------------------

** RUN THIS IN ASK MODE **
Inspect the files `prompts/requirements.md`, `prompts/plan.md`. These change have been implemented in the project.
Review the project as needed. Plan additional sections in the guideline.md file for the changes which have been implemented in the project.
Include instructions for the project structure, and for building and testing the frontend project.
Also identify any best practices used for the frontend code.

-------------------------------------------
The frontend project has build errors. Fix errors, verify tests are passing.

------------------------------------------
The command `npm run lint` shows lint errors. 
Inspect and fix the lint errors. Verify there are no lint errors.

--------------------------------------------

Inspect the frontend project. The styling for radix and shadcn if not working properly.
Make necessary changes to fix the styling. Verify the project builds and tests run without errors.
