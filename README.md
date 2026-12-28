# TaskVector

A personal task tracker built with React, Express, Node.js and MongoDB. Each user can create, edit and complete tasks, filter by status or priority, and sort by due date.

**[Open the live demo](https://taskvector-jet.vercel.app)** · [Run locally](#run-locally) · [API endpoints](#api-endpoints) · [Design decisions](#design-decisions) · [Limitations](#limitations)

**Try it in a minute.** Register with fictional details and a unique test password. Create two tasks, mark one complete, then select **Completed** to filter the list. The summary counts update as you work. The first request can take a moment while the API wakes up.

![TaskVector dashboard with eight sample tasks, status totals and filters](docs/screenshots/dashboard.png)

<details>
<summary>See the mobile dashboard, filters and task form</summary>

| Dashboard | Filters | New task |
| --- | --- | --- |
| ![Mobile task list](docs/screenshots/mobile-dashboard.png) | ![Mobile filters](docs/screenshots/mobile-filters.png) | ![Mobile task form](docs/screenshots/mobile-create.png) |

[View all screenshots](docs/screenshots/)

</details>

## Run locally

Use Node.js 22.13.1 or newer and npm 10+. Demo mode runs a temporary MongoDB instance. The first run may download the MongoDB binary.

### 1. Clone and install

```sh
git clone https://github.com/Joeljerald/Alabtechnology.git
cd Alabtechnology
npm ci
npm --prefix server ci
npm --prefix client ci
```

### 2. Configure the environment

Copy [server/.env.example](server/.env.example) and [client/.env.example](client/.env.example) into their respective folders as `.env` files. On a fresh clone, these commands work in PowerShell, macOS and Linux shells.

```sh
cp server/.env.example server/.env
cp client/.env.example client/.env
node -p "require('node:crypto').randomBytes(64).toString('hex')"
```

Paste the generated value after `JWT_SECRET=` in **server/.env**. Keep both `.env` files private. The other defaults work for demo mode.

### 3. Start the app

```sh
npm run dev:memory
```

Open [localhost:5173](http://localhost:5173) and register. Check the [API health endpoint](http://localhost:5000/api/health) if the app cannot connect.

<details>
<summary>Persistent MongoDB and optional sample data</summary>

For data that survives restarts, set `MONGO_URI` in `server/.env` to a local MongoDB or Atlas connection string and use `npm run dev` instead. The local default is `mongodb://127.0.0.1:27017/taskvector`.

To test pagination, register `reviewer@example.com` in the persistent development database, then run this command from the repository root in another terminal.

```sh
npm --prefix server run seed -- --email=reviewer@example.com
```

Each run adds 15 sample tasks. The seed script connects to `MONGO_URI` and cannot populate the separate in-memory instance.

</details>

## Verify the project

| Command | What it checks |
| --- | --- |
| `npm test` | API integration tests against isolated MongoDB plus client date and keyboard navigation tests |
| `npm run lint` | React source with ESLint |
| `npm run build` | Production frontend build in `client/dist` |

## API endpoints

All task routes and `/api/auth/me` require the session cookie. See the [API reference](docs/API.md) for query parameters, validation rules and JSON examples.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check API availability |
| POST | `/api/auth/register` | Create an account and sign in |
| POST | `/api/auth/login` | Start a session |
| POST | `/api/auth/logout` | Clear the session cookie |
| GET | `/api/auth/me` | Get the signed-in user |
| GET | `/api/tasks` | Search titles, filter, sort and paginate tasks |
| GET | `/api/tasks/summary` | Count the user's tasks by status |
| GET | `/api/tasks/:id` | Read one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update selected task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

## Design decisions

- **Accounts and ownership.** The server hashes passwords with bcrypt and stores the signed JWT in an HttpOnly cookie. Task queries use the authenticated user's ID. Changing a task ID cannot grant access to another user's tasks.
- **Sorting and pagination.** The compound index `{ user: 1, dueDate: 1, _id: 1 }` supports due-date ordering per user. The ID breaks ties when dates match.
- **Dashboard counts.** MongoDB filters by owner before grouping by status. Totals cover the user's full list, even when the table shows one filtered page.
- **Dates.** Due dates are calendar days. The API accepts `YYYY-MM-DD` and stores UTC midnight to keep the displayed day consistent.
- **Deployment.** Vercel forwards `/api` to Render. The browser uses the app's own origin for session cookies. MongoDB Atlas stores the hosted data.

## Limitations

The requested task-tracking features are implemented. Password reset and email verification are outside this version's scope. Title search and offset pagination suit personal task lists. Large datasets may need a search index and cursor-based pagination.

[Joel Jerald](https://github.com/Joeljerald)
