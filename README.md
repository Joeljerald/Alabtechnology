# Taskora

Taskora is a clean, full-stack MERN (MongoDB, Express, React, Node.js) task management application built with a focus on correctness, security, responsive UI, and maintainable code.

## Key Features

- **Cookie-Based JWT Authentication**: User registration, login, logout, and persistent session restoration using `HttpOnly` cookies and `bcryptjs` password hashing.
- **Strict User Isolation**: Every task query, mutation, and aggregation is scoped to the authenticated user's ID.
- **Task CRUD & Detail View**: Create, view, edit, and delete tasks with confirmation dialogs and calendar-date due date semantics (immune to timezone shifts).
- **Server-Side Search, Filtering, Sorting & Pagination**:
  - Debounced case-insensitive title search (`350ms`) with regex escaping and stale-request cancellation.
  - Filter by status (`todo`, `in_progress`, `completed`) and priority (`low`, `medium`, `high`).
  - Sort by due date (`asc` / `desc`) with deterministic `_id` tie-breaking.
  - Server-side pagination (`10` tasks per page by default).
- **MongoDB Aggregation Summary**: Live status breakdown (`Total`, `To Do`, `In Progress`, `Completed`) powered by a MongoDB `$match` + `$group` pipeline, with clickable filter cards.
- **Responsive Design**: Desktop table layout and mobile card layout tested across `320px` to `1920px` viewports.

## Technology Stack

**Frontend**
- React 18 (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Hot Toast
- React Context API + Hooks

**Backend**
- Node.js & Express.js (ES Modules)
- MongoDB & Mongoose
- JSON Web Tokens (`jsonwebtoken`) + `cookie-parser`
- `bcryptjs`
- `zod`
- `helmet`, `cors`, `express-rate-limit`

**Testing**
- Vitest
- Supertest
- `mongodb-memory-server` (isolated in-memory test database)

## Project Structure

```text
taskora/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/        # BrandLogo, Spinner, TaskBadges
│   │   │   ├── layout/        # Navbar
│   │   │   └── tasks/         # SummaryCards, TaskFilters, TaskList, Pagination, Modals
│   │   ├── context/           # AuthContext
│   │   ├── hooks/             # useDebounce
│   │   ├── pages/             # LoginPage, RegisterPage, DashboardPage
│   │   ├── routes/            # ProtectedRoute, PublicOnlyRoute
│   │   ├── services/          # api, authService, taskService
│   │   ├── utils/             # dateUtils, taskConstants
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/            # env, db
│   │   ├── controllers/       # authController, taskController
│   │   ├── middleware/        # authMiddleware, csrfProtection, errorMiddleware, validate
│   │   ├── models/            # User, Task
│   │   ├── routes/            # authRoutes, taskRoutes
│   │   ├── utils/             # ApiError, asyncHandler, dateUtils, tokenUtils, seedTasks
│   │   ├── validators/        # authValidator, taskValidator
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/                 # setup, auth.test.js, tasks.test.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- **Node.js**: v20+ (tested on v22.13.1)
- **npm**: v10+
- **MongoDB**: Local MongoDB Community Server (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

## Installation & Setup

1. **Install all dependencies** (root, server, and client):
   ```bash
   npm run install:all
   ```

2. **Configure environment variables**:
   Copy the example files:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

   Generate a strong local `JWT_SECRET` using Node.js:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Paste the output into `server/.env` as `JWT_SECRET=<generated-secret>`.

   **`server/.env.example`**:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/taskora
   JWT_SECRET=
   JWT_EXPIRES_IN=1d
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

   **`client/.env.example`**:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **MongoDB Connection**:
   - **Local**: Ensure `mongod` is running on `127.0.0.1:27017`.
   - **Atlas**: Replace `MONGO_URI` in `server/.env` with your MongoDB Atlas SRV string.

## Running the Application

**Development (both frontend and backend concurrently)**:
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

If you do not have MongoDB installed locally yet, you can run with a temporary in-memory MongoDB instance:
```bash
npm run dev:memory
```

**Optional Sample Data Seeding**:
After registering an account in the UI, you can populate 15 sample tasks for pagination and filter testing:
```bash
npm --prefix server run seed -- --email=your-registered-email@example.com
```

**Production Build**:
```bash
npm run build
```
The optimized static frontend is generated in `client/dist/`.

## Testing & Linting

**Backend Integration Tests** (runs against an isolated `mongodb-memory-server` instance):
```bash
npm test
```

**Frontend ESLint**:
```bash
npm run lint
```

## API Endpoints

### Health
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | No | API health check |

### Authentication
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | No | Register a new user and set HttpOnly JWT cookie |
| `POST` | `/api/auth/login` | No | Authenticate user and set HttpOnly JWT cookie |
| `POST` | `/api/auth/logout` | No | Clear JWT cookie |
| `GET` | `/api/auth/me` | Yes | Return authenticated user profile |

### Tasks
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Yes | List user tasks with search, filters, sort, and pagination |
| `GET` | `/api/tasks/summary` | Yes | Aggregated task counts per status for current user |
| `GET` | `/api/tasks/:id` | Yes | Get single task owned by current user |
| `POST` | `/api/tasks` | Yes | Create a new task |
| `PATCH` | `/api/tasks/:id` | Yes | Update allowed fields on an owned task |
| `DELETE` | `/api/tasks/:id` | Yes | Delete an owned task |

**Query Parameter Example**:
```http
GET /api/tasks?search=design&status=todo&priority=high&sort=asc&page=1&limit=10
```
- `search`: Case-insensitive substring match on `title` (regex special characters are escaped).
- `status`: `todo` | `in_progress` | `completed`
- `priority`: `low` | `medium` | `high`
- `sort`: `asc` | `desc` (sorts by `dueDate`, then `_id` for stable ordering)
- `page`: Positive integer (default `1`)
- `limit`: `1`–`50` (default `10`)

## Database Schema, Indexing & Aggregation

- **User**: `name`, `email` (unique, lowercased, trimmed), `password` (bcrypt hashed, `select: false`), `createdAt`, `updatedAt`.
- **Task**: `user` (`ObjectId` ref `User`), `title` (max 120), `description` (max 1000), `status` (`todo` | `in_progress` | `completed`), `priority` (`low` | `medium` | `high`), `dueDate` (`Date` stored at UTC midnight for calendar-date consistency), `createdAt`, `updatedAt`.
- **Compound Index**: `{ user: 1, dueDate: 1, _id: 1 }`
  - Covers user-scoped queries (`{ user }`) via the index prefix and supports ascending/descending `dueDate` sorting with `_id` tie-breaking without an in-memory sort.
- **Aggregation (`GET /api/tasks/summary`)**:
  - Uses `$match` on the authenticated user's `ObjectId`, followed by `$group` by `$status` with `$sum: 1`, normalizing missing statuses to `0`.

## Security & Technical Decisions

- **HttpOnly Cookies over `localStorage`**: Prevents XSS scripts from reading the JWT. Paired with `SameSite=Lax`, `cors` origin restriction, and `Origin` header validation (`csrfProtection`) on state-changing requests.
- **Calendar-Date Due Dates**: Due dates are validated as `YYYY-MM-DD` strings and stored at UTC midnight (`00:00:00.000Z`), preventing timezone offsets from shifting the selected calendar day.
- **Consistent 404 for Inaccessible Tasks**: Both non-existent task IDs and tasks owned by other users return `404 Task not found` to avoid leaking resource existence.

## Known Limitations

- Refresh tokens are not implemented; sessions expire after `JWT_EXPIRES_IN` (default `1d`).
- Email verification and password reset flows are intentionally omitted per assignment scope.
- Production deployment serves frontend and backend separately unless configured behind a reverse proxy.
