<div align="center">
  <img src="./client/public/favicon.svg" alt="TaskVector logo" width="48" height="48" />
  <h1>TaskVector</h1>
  <p><strong>A personal task workspace built with the MERN stack.</strong></p>
  <p>
    <a href="https://taskvector-jet.vercel.app"><strong>Live Application &rarr; taskvector-jet.vercel.app</strong></a>
  </p>
  <p>
    <sub>Note: The backend is hosted on Render&apos;s free tier and may take 20–40 seconds to wake after a period of inactivity.</sub>
  </p>
  <p>
    TaskVector helps users organize tasks, manage priorities, track deadlines, and monitor progress
    through a responsive dashboard with authenticated, user-specific task management.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=0F172A" alt="React" />
    <img src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat-square&logo=javascript&logoColor=0F172A" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js and Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>

  <p>
    <a href="#application-preview">Preview</a> &middot;
    <a href="#key-features">Features</a> &middot;
    <a href="#quick-start">Quick Start</a> &middot;
    <a href="#application-architecture">Architecture</a> &middot;
    <a href="#api-documentation">API Reference</a> &middot;
    <a href="#automated-testing">Testing</a>
  </p>
</div>

---

## Application Preview

<img
  src="./docs/screenshots/dashboard.png"
  alt="TaskVector dashboard showing task statistics, filters, and task management table"
  width="100%"
/>

<details>
<summary><strong>More screenshots: Authentication, Grid View, Task Modals, Mobile Views, and Empty State</strong></summary>

#### Authentication

| Login Page | Registration Page | Mobile Login (`390px`) |
| :---: | :---: | :---: |
| <img src="./docs/screenshots/login.png" alt="TaskVector login page with the paper plane illustration" width="100%" /> | <img src="./docs/screenshots/register.png" alt="TaskVector registration page with password rules" width="100%" /> | <img src="./docs/screenshots/mobile-login.png" alt="TaskVector mobile login view" width="240" /> |

#### Workspace Views &amp; Dialogs

| Grid View | Create Task Modal | Edit Task Modal |
| :---: | :---: | :---: |
| <img src="./docs/screenshots/grid-view.png" alt="TaskVector dashboard in card grid view" width="100%" /> | <img src="./docs/screenshots/create-task.png" alt="Create new task modal" width="100%" /> | <img src="./docs/screenshots/edit-task.png" alt="Edit existing task modal" width="100%" /> |

| Task Details Modal | Delete Confirmation Modal |
| :---: | :---: |
| <img src="./docs/screenshots/task-details.png" alt="Task details modal" width="100%" /> | <img src="./docs/screenshots/delete-confirmation.png" alt="Delete confirmation modal" width="100%" /> |

#### Responsive Experience &amp; Empty State

| Mobile Dashboard (`390px`) | Empty Dashboard |
| :---: | :---: |
| <img src="./docs/screenshots/mobile-dashboard.png" alt="TaskVector mobile dashboard with summary cards and task cards" width="260" /> | <img src="./docs/screenshots/empty-state.png" alt="TaskVector empty dashboard state" width="100%" /> |

| Register | First task | Filters | Create task |
| :---: | :---: | :---: | :---: |
| ![Register on mobile](./docs/screenshots/mobile-register.png) | ![New workspace on mobile](./docs/screenshots/mobile-empty.png) | ![Mobile filters](./docs/screenshots/mobile-filters.png) | ![Create a task on mobile](./docs/screenshots/mobile-create.png) |

</details>

---

## Key Features

| Area | Capabilities |
| :--- | :--- |
| **Authentication** | User registration and login, `bcryptjs` password hashing, signed JWT stored in `HttpOnly` cookies, protected routes, session restoration after page refresh, and logout. |
| **Task Management** | Create, view details, edit, and delete tasks (with confirmation modal), manage statuses (`todo`, `in_progress`, `completed`) and priorities (`low`, `medium`, `high`), calendar-date due dates, and overdue indicators for incomplete tasks. |
| **Search & Organization** | Debounced title search (`350ms`) with stale-request cancellation, status and priority filters, combined filtering, ascending/descending due-date sorting, server-side pagination, and one-click filter reset. |
| **Dashboard** | Live MongoDB aggregation counts for Total, To Do, In Progress, and Completed tasks, with interactive summary cards that filter the task list. |
| **User Experience** | Desktop table layout and responsive mobile task cards, loading skeletons, empty states, inline form validation, toast notifications, and keyboard `Escape` / focus management for modals and menus. |

---

## Quick Start

### Prerequisites

- **Node.js**: v22.13.1 or newer LTS (recommended)
- **npm**: v10+
- **MongoDB**: Optional if using the in-memory demo mode (`npm run dev:memory`); required for persistent storage (`npm run dev`).

### 1. Clone the repository

```bash
git clone https://github.com/Joeljerald/Alabtechnology.git
cd Alabtechnology
```

### 2. Install dependencies

```bash
npm ci
npm --prefix server ci
npm --prefix client ci
```

### 3. Configure environment variables

Copy the tracked `.env.example` templates into local `.env` files:

**Windows PowerShell:**
```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

**macOS / Linux:**
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 4. Generate a local JWT secret

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Assign the generated string to `JWT_SECRET` in `server/.env`. Both startup modes require it. Tests generate an independent temporary secret.

### 5. Start the application

#### Option A — Quick Local Demo (In-Memory MongoDB)

```bash
npm run dev:memory
```

- **MongoDB installation required**: No. Uses `mongodb-memory-server` automatically in development.
- **Note**: On first run, `mongodb-memory-server` downloads the local MongoDB binary if not already cached. Data is stored in memory and resets when the server stops.
- `server/.env` and `client/.env` are still used for `PORT`, `JWT_SECRET`, `CLIENT_URL`, and `VITE_API_URL`.

#### Option B — Persistent MongoDB (Local or Atlas)

1. Ensure local MongoDB Community Server is running on `127.0.0.1:27017` or set `MONGO_URI` in `server/.env` to a MongoDB Atlas connection string.
2. Start both servers:

```bash
npm run dev
```

### 6. Open the application

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`
- **Health Check**: `http://localhost:5000/api/health`

Register a new sample account directly from the UI to begin creating and managing tasks.

---

## Environment Configuration

### Backend (`server/.env.example`)

For an existing installation, keep your current `MONGO_URI` to continue using the same accounts and tasks. New local installations default to the `taskvector` database.

| Variable | Required | Safe Local Example | Purpose |
| :--- | :--- | :--- | :--- |
| `PORT` | No | `5000` | Express server port |
| `NODE_ENV` | No | `development` | Runtime mode (`development`, `production`, `test`) |
| `MONGO_URI` | Yes (for `dev`) | `mongodb://127.0.0.1:27017/taskvector` | MongoDB connection string |
| `JWT_SECRET` | Yes (development and production) | *(generated locally)* | Secret key used to sign and verify JWT cookies |
| `JWT_EXPIRES_IN` | No | `1d` | Shared lifetime of the JWT and sign-in cookie |
| `CLIENT_URL` | No | `http://localhost:5173` | Allowed frontend origin for CORS and `Origin` checks |

Set `JWT_EXPIRES_IN` to a positive whole number of seconds or add a unit (`s`, `m`, `h`, `d`, `w`). For example, `3600`, `60m`, and `1h` all give a one-hour session. Omit the variable to use one day. Blank, zero, negative, or unsupported values stop startup with a configuration error.

### Frontend (`client/.env.example`)

| Variable | Required | Safe Local Example | Purpose |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | No | `http://localhost:5000/api` | Base URL for Axios API requests |

---

## Sample Data & Reviewer Walkthrough

### Optional Sample Data Script

After starting the app with a **persistent** MongoDB connection (`npm run dev`) and registering a sample account (for example, `reviewer@example.com`), you can populate **15 sample tasks** across statuses, priorities, and due dates:

```bash
npm --prefix server run seed -- --email=reviewer@example.com
```

- **Prerequisites**: The target account must already exist in the database, and `server/.env` must point to the persistent `MONGO_URI`.
- **Behavior**: Inserts 15 sample tasks each time it is run. Running it against a separate `dev:memory` process will not populate that temporary in-memory instance because `seedTasks.js` connects to `MONGO_URI` in its own process.

### Reviewer Walkthrough

1. Register a fictional account on `/register` (e.g., `reviewer@example.com`).
2. Create tasks via **+ New Task** or run the sample seed script.
3. Observe the MongoDB aggregation counts on the four summary cards.
4. Search for a task title and test the inline clear (`X`) button.
5. Combine status and priority filters, then toggle due-date sorting (`Earliest` / `Latest`).
6. Navigate across pages using pagination controls.
7. Edit a task's status and confirm that summary counts update immediately.
8. Delete a task through the confirmation modal.
9. Log out from the top-right user menu and sign back in to confirm persistence.

---

## Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite, JavaScript | Component-based UI and fast dev/build tooling |
| **Styling & Icons** | Tailwind CSS, Lucide React | Utility-first responsive styling and SVG icons |
| **Routing & Feedback** | React Router DOM, React Hot Toast | Client-side route guards and toast notifications |
| **HTTP Client** | Axios | Centralized API client with `withCredentials` and interceptors |
| **Backend** | Node.js, Express.js | REST API server and middleware pipeline |
| **Database** | MongoDB, Mongoose | Document storage, schema validation, and aggregation |
| **Auth & Validation** | `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `zod` | Password hashing, HttpOnly JWT sessions, and schema validation |
| **Protection** | `helmet`, `cors`, `express-rate-limit`, Origin middleware | Security headers, origin restrictions, and auth rate limiting |
| **Testing** | Vitest, Supertest, `mongodb-memory-server` | Isolated backend API integration testing |

---

## Application Architecture

```mermaid
flowchart TD
  Browser["User Browser"] --> ReactApp["React Frontend (Vite + Context)"]
  ReactApp --> AxiosClient["Axios Service (withCredentials)"]
  AxiosClient --> ExpressAPI["Express REST API"]
  ExpressAPI --> PublicAuth["Public Auth Routes (/register, /login, /logout)"]
  ExpressAPI --> AuthMiddleware["Auth Middleware (JWT Cookie Verify)"]
  AuthMiddleware --> ProtectedRoutes["Protected Routes (/auth/me, /tasks/*)"]
  PublicAuth --> Validation["Zod Request Validation"]
  ProtectedRoutes --> Validation
  Validation --> Controllers["Express Controllers"]
  Controllers --> MongooseODM["Mongoose ODM"]
  MongooseODM --> MongoDB[("MongoDB")]
  MongoDB --> UsersCol["users Collection"]
  MongoDB --> TasksCol["tasks Collection"]
```

Requests from the React UI flow through a centralized Axios client (`withCredentials: true`) to the Express API. Public authentication routes issue an `HttpOnly` JWT cookie, while protected routes pass through `authenticate` middleware (verifying the cookie and attaching `req.user`) and `Zod` validation before reaching controllers and Mongoose models.

---

## Project Structure

```text
Alabtechnology/
├── client/
│   ├── public/
│   │   └── favicon.svg          # TaskVector browser icon
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/            # Two-column AuthLayout
│   │   │   ├── common/          # BrandLogo, Spinner, TaskBadges
│   │   │   ├── layout/          # Navbar with user dropdown
│   │   │   └── tasks/           # SummaryCards, TaskFilters, TaskList, Pagination, Modals
│   │   ├── context/             # AuthContext provider
│   │   ├── hooks/               # useAuth, useDebounce
│   │   ├── pages/               # LoginPage, RegisterPage, DashboardPage
│   │   ├── routes/              # ProtectedRoute, PublicOnlyRoute
│   │   ├── services/            # api.js (Axios requests and errors)
│   │   ├── utils/               # dateUtils, dialogFocus, taskConstants
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tests/                   # Dashboard helper tests
│   ├── .env.example
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/              # env, db connection
│   │   ├── controllers/         # authController, taskController
│   │   ├── middleware/          # authenticate, csrfProtection, errorHandler, validate
│   │   ├── models/              # User, Task
│   │   ├── routes/              # authRoutes, taskRoutes
│   │   ├── utils/               # ApiError, asyncHandler, dateUtils, seedTasks, tokenUtils
│   │   ├── validators/          # authValidator, taskValidator
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/                   # setup, auth.test.js, tasks.test.js
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── screenshots/             # Application UI screenshots
│   └── API.md                   # Extended API request/response examples
├── .gitignore
├── package.json
└── README.md
```

---

## API Documentation

Base URL: `http://localhost:5000/api` — see [docs/API.md](./docs/API.md) for full query parameter details and JSON request/response examples.

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | No | API health status |
| `POST` | `/api/auth/register` | No | Register account and set `HttpOnly` JWT cookie |
| `POST` | `/api/auth/login` | No | Sign in and set `HttpOnly` JWT cookie |
| `POST` | `/api/auth/logout` | No | Clear authentication cookie |
| `GET` | `/api/auth/me` | Yes | Return current authenticated user |
| `GET` | `/api/tasks` | Yes | List owned tasks (`search`, `status`, `priority`, `sort`, `page`, `limit`) |
| `GET` | `/api/tasks/summary` | Yes | Aggregated counts per status for authenticated user |
| `GET` | `/api/tasks/:id` | Yes | Fetch a single owned task |
| `POST` | `/api/tasks` | Yes | Create a new task |
| `PATCH` | `/api/tasks/:id` | Yes | Update allowed fields on an owned task |
| `DELETE` | `/api/tasks/:id` | Yes | Delete an owned task |

---

## Database Design

### `users` Collection

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto | Primary document identifier |
| `name` | `String` | Yes | User display name (2–80 chars, trimmed) |
| `email` | `String` | Yes | Unique, lowercased, trimmed email address |
| `password` | `String` | Yes | `bcryptjs` hash (`select: false`, excluded from JSON) |
| `createdAt` | `Date` | Auto | Creation timestamp |
| `updatedAt` | `Date` | Auto | Last update timestamp |

### `tasks` Collection

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto | Primary document identifier |
| `user` | `ObjectId` | Yes | Reference to owning `User` |
| `title` | `String` | Yes | Task title (trimmed, max 120 chars) |
| `description` | `String` | No | Task details (trimmed, max 1000 chars, default `""`) |
| `status` | `String` | No | `todo`, `in_progress`, or `completed` (default `todo`) |
| `priority` | `String` | No | `low`, `medium`, or `high` (default `medium`) |
| `dueDate` | `Date` | Yes | Calendar due date stored at UTC midnight |
| `createdAt` | `Date` | Auto | Creation timestamp |
| `updatedAt` | `Date` | Auto | Last update timestamp |

```mermaid
erDiagram
  USER ||--o{ TASK : owns
  USER {
    ObjectId _id
    string name
    string email
    string password
  }
  TASK {
    ObjectId _id
    ObjectId user
    string title
    string description
    string status
    string priority
    date dueDate
  }
```

### Indexes

- **Users**: Unique index on `{ email: 1 }` prevents duplicate accounts.
- **Tasks**: Compound index `{ user: 1, dueDate: 1, _id: 1 }`.
  - `user` leads the index because every task query is scoped to the authenticated user.
  - `dueDate` supports ascending and descending due-date sorting without an in-memory sort.
  - `_id` provides deterministic tie-breaking when multiple tasks share the same due date.
  - *Sample query check*: An `explain('executionStats')` run on a 30-task user list (`sort({ dueDate: 1, _id: 1 }).limit(10)`) returned `10` documents after examining `10` index keys and `10` documents with no in-memory `SORT` stage. Title `$regex` searches still scan user-matched documents.

### Aggregation (`GET /api/tasks/summary`)

Uses `$match` on the authenticated user's `ObjectId`, followed by `$group` by `$status` with `$sum: 1`. Missing statuses are normalized to `0` and summed into `total`:

```json
{
  "success": true,
  "data": {
    "total": 24,
    "todo": 8,
    "inProgress": 6,
    "completed": 10
  }
}
```

---

## Authentication and Authorization

1. **Registration**: Input is validated with `Zod`; `User` hashes the password via a `bcryptjs` pre-save hook before storing.
2. **Login**: Credentials are verified against the stored hash, and a signed JWT is placed in an `HttpOnly` cookie (`SameSite=Lax`, `Secure` in production).
3. **Session Restoration**: On app load, `AuthContext` calls `GET /api/auth/me` so authenticated sessions persist across page refreshes.
4. **Ownership Enforcement**: Protected routes verify the JWT via `authenticate` middleware and scope every task query (`{ _id, user: req.user.id }`) to the authenticated user. Nonexistent and unauthorized tasks both return `404`.
5. **Logout**: `POST /api/auth/logout` clears the `token` cookie.
6. **Additional Protections**: `helmet`, `cors` origin restriction, `Origin` header validation on state-changing requests, `express-rate-limit` on `/register` and `/login`, `100kb` JSON body limit, and centralized error handling that hides stack traces in production.

---

## Automated Testing

The first test run may download a MongoDB binary. Allow time for the download.

Backend integration tests run against an isolated `mongodb-memory-server` instance with strict guards ensuring `clearTestDatabase()` only runs when `NODE_ENV === 'test'` and the connection matches the temporary test database port and name.

| Test Area | File | Tests | Coverage Highlights |
| :--- | :--- | :---: | :--- |
| **Authentication** | `server/tests/auth.test.js` | 12 | Registration, duplicate email, validation, login, expired and missing sessions, logout, and matching JWT and cookie lifetimes |
| **Request parsing** | `server/tests/auth.test.js` | 2 | Malformed JSON and request size limits |
| **Session configuration** | `server/tests/auth.test.js` | 2 | Duration units, default lifetime and invalid values |
| **Tasks** | `server/tests/tasks.test.js` | 22 | Task CRUD, completion and reopening, defaults, boundary lengths, leap-year/invalid dates, regex-escaped search, combined filters, sorting, pagination bounds, aggregation counts, User A/B isolation |
| **Dashboard helpers** | `client/tests/dashboard.test.js` | 4 | Calendar dates, overdue labels and dialog keyboard navigation |
| **Total** | | **42** | |

```bash
npm test       # Run 38 backend tests and 4 frontend utility tests
npm run lint   # Run frontend ESLint
npm run build  # Build frontend production bundle (client/dist)
```

**Separate browser checks** (not part of `npm test`)

- Simulate a failed summary request. The task list should remain usable and **Retry summary** should restore the counts.
- Simulate a failed list request. **Retry** should restore the rows without clearing the filters.
- Delay a search response and type another query. The loading indicator should remain until the latest query finishes, and only its results should appear.
- Simulate an expired session during a task request. The app should return to sign-in.

---

## Technical Decisions and Trade-Offs

| Decision | Reason |
| :--- | :--- |
| **React Context** | Auth state (`user`, `login`, `logout`) is global but low-frequency; Context avoids Redux boilerplate for a focused app. |
| **Axios** | Centralizes `baseURL`, `withCredentials: true`, and `401` session-expiration handling in one service module. |
| **HttpOnly JWT Cookies** | Prevents client-side JavaScript from reading auth tokens (unlike `localStorage`), paired with `SameSite=Lax` and `Origin` checks. |
| **Server-Side Pagination** | Keeps payload sizes small (`10` items per page) and avoids loading an entire collection into browser memory. |
| **Debounced Search (`350ms`)** | Prevents firing an API request on every keystroke while keeping search responsive. |
| **AbortController** | Cancels superseded in-flight task/summary requests so slower responses cannot overwrite newer filter results. |
| **MongoDB Aggregation** | Computes status counts directly in MongoDB via `$match` and `$group` instead of fetching all tasks to count on the client. |
| **Compound Index** | `{ user: 1, dueDate: 1, _id: 1 }` aligns with user-scoped queries and deterministic due-date sorting. |
| **Calendar-Date Handling** | Validating `YYYY-MM-DD` strings and storing UTC midnight prevents timezone offsets from shifting due dates across regions. |
| **Reusable Task Form** | Sharing `TaskFormModal` for create and edit workflows eliminates duplicate form state and validation logic. |
| **Mongoose `.lean()` Queries** | Skips Mongoose document hydration on read-only `getTasks` and `getTaskById` queries while preserving JSON output. |
| **Isolated Integration Testing** | `mongodb-memory-server` keeps destructive test runs completely separate from development databases. |

---

## Known Limitations

- **In-Memory Dev Data**: `npm run dev:memory` stores data temporarily in memory and requires an initial MongoDB binary download if not cached.
- **Query Scalability**: Offset pagination (`skip`/`limit`) and `$regex` title searches work well for personal task lists but would require cursor pagination and text/Atlas indexes at large scale.
- **Cross-Origin Cookies**: `SameSite=Lax` is suited to same-origin hosting (or reverse-proxy `/api` routing); separate frontend/backend production domains require `SameSite=None` with `Secure`.
- **Out-of-Scope Auth Features**: Email verification, password reset, and refresh-token rotation are intentionally omitted.

---

## Available npm Scripts

| Command | Working Directory | Purpose |
| :--- | :--- | :--- |
| `npm ci` | Root | Install root `concurrently` dependency from lockfile |
| `npm --prefix server ci` | Root | Install backend dependencies from lockfile |
| `npm --prefix client ci` | Root | Install frontend dependencies from lockfile |
| `npm run dev` | Root | Run backend and frontend concurrently with persistent MongoDB |
| `npm run dev:memory` | Root | Run backend and frontend concurrently with temporary in-memory MongoDB |
| `npm test` | Root | Run backend and dashboard helper tests |
| `npm run lint` | Root | Run ESLint across frontend source files |
| `npm run build` | Root | Build production frontend bundle in `client/dist/` |
| `npm --prefix server run seed -- --email=reviewer@example.com` | Root | Insert 15 sample tasks for an existing user in persistent MongoDB |

---

## Author

- **GitHub**: [@Joeljerald](https://github.com/Joeljerald)
- **Repository**: [https://github.com/Joeljerald/Alabtechnology](https://github.com/Joeljerald/Alabtechnology)
