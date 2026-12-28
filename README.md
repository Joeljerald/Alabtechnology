# TaskVector

[Live demo](https://taskvector-jet.vercel.app) · A personal task tracker built with React, Express, Node.js and MongoDB.

## Run locally

Use Node.js 22.13.1 or newer and npm 10+. Run these commands in PowerShell, macOS or Linux.

```sh
git clone https://github.com/Joeljerald/Alabtechnology.git
cd Alabtechnology
npm ci
npm --prefix server ci
npm --prefix client ci
cp server/.env.example server/.env
cp client/.env.example client/.env
node -p "require('node:crypto').randomBytes(64).toString('hex')"
```

Paste the generated value after `JWT_SECRET=` in `server/.env`. Keep both `.env` files private. The [server](server/.env.example) and [client](client/.env.example) templates include the other local defaults.

Run `npm run dev:memory`, open [localhost:5173](http://localhost:5173) and register with sample details. The first run may download MongoDB. Demo data disappears on restart.

For persistent storage, set `MONGO_URI` in `server/.env` to a local MongoDB or Atlas connection string and run `npm run dev` instead.

## API endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check API availability |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Get the current user |
| GET | `/api/tasks` | List tasks with `search`, `status`, `priority`, `sort`, `page` and `limit` |
| GET | `/api/tasks/summary` | Count tasks by status |
| GET | `/api/tasks/:id` | Read a task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Decisions and limitations

- Passwords are hashed with bcrypt. A JWT in an HttpOnly cookie identifies the user, and every task query checks ownership.
- The `{ user: 1, dueDate: 1, _id: 1 }` index supports due-date sorting with consistent ordering when dates match.
- All requested features are implemented. The hosted API may take a moment to wake after inactivity.
