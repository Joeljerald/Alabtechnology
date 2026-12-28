# TaskVector API Reference

**Base URL**: `http://localhost:5000/api`

## Authentication & Request Headers

- **Cookie-Based Sessions**: `POST /api/auth/register` and `POST /api/auth/login` issue a signed JWT stored in an `HttpOnly` cookie named `token` (`SameSite=Lax`, `Secure` in production).
- **Browser Requests**: Client requests must send credentials (`withCredentials: true` in Axios).
- **Origin Validation**: State-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) that include an `Origin` header must match `CLIENT_URL`. When testing locally with `curl` or API clients, omit `Origin` or set it to `http://localhost:5173`.

---

## Endpoints Overview

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | No | Health check |
| `POST` | `/api/auth/register` | No | Register a new user and set auth cookie |
| `POST` | `/api/auth/login` | No | Authenticate user and set auth cookie |
| `POST` | `/api/auth/logout` | No | Clear auth cookie |
| `GET` | `/api/auth/me` | Yes | Get current authenticated user |
| `GET` | `/api/tasks` | Yes | List owned tasks with search, filters, sort, and pagination |
| `GET` | `/api/tasks/summary` | Yes | Aggregated task counts per status for current user |
| `GET` | `/api/tasks/:id` | Yes | Get a single owned task by ID |
| `POST` | `/api/tasks` | Yes | Create a new task |
| `PATCH` | `/api/tasks/:id` | Yes | Update allowed fields on an owned task |
| `DELETE` | `/api/tasks/:id` | Yes | Delete an owned task |

---

## Query Parameters (`GET /api/tasks`)

| Parameter | Type | Accepted Values | Default | Max / Constraints | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `search` | `string` | Any text | `""` | Max 100 chars | Case-insensitive title substring match (regex-escaped) |
| `status` | `string` | `todo`, `in_progress`, `completed` | `""` | Optional | Filter tasks by status |
| `priority` | `string` | `low`, `medium`, `high` | `""` | Optional | Filter tasks by priority |
| `sort` | `string` | `asc`, `desc` | `asc` | Optional | Sort by `dueDate` (with `_id` tie-breaker) |
| `page` | `number` | Positive integer | `1` | Min `1` | Page number for pagination |
| `limit` | `number` | Positive integer | `10` | `1`–`50` | Number of tasks per page |

**Combined Query Example**:
```http
GET /api/tasks?search=design&status=todo&priority=high&sort=asc&page=1&limit=10
```

---

## Request & Response Examples

### Create a Task (`POST /api/tasks`)

**Request**:
```json
{
  "title": "Design onboarding modal",
  "description": "Add responsive spacing and keyboard Escape support.",
  "status": "todo",
  "priority": "high",
  "dueDate": "2026-12-30"
}
```

**Response (`201 Created`)**:
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "task": {
      "_id": "676f1a2b3c4d5e6f7a8b9c01",
      "user": "676f1a000000000000000001",
      "title": "Design onboarding modal",
      "description": "Add responsive spacing and keyboard Escape support.",
      "status": "todo",
      "priority": "high",
      "dueDate": "2026-12-30T00:00:00.000Z",
      "createdAt": "2026-12-28T10:00:00.000Z",
      "updatedAt": "2026-12-28T10:00:00.000Z"
    }
  }
}
```

### Update a Task (`PATCH /api/tasks/:id`)

**Request**:
```json
{
  "status": "completed",
  "priority": "medium"
}
```

**Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "task": {
      "_id": "676f1a2b3c4d5e6f7a8b9c01",
      "user": "676f1a000000000000000001",
      "title": "Design onboarding modal",
      "description": "Add responsive spacing and keyboard Escape support.",
      "status": "completed",
      "priority": "medium",
      "dueDate": "2026-12-30T00:00:00.000Z",
      "createdAt": "2026-12-28T10:00:00.000Z",
      "updatedAt": "2026-12-28T10:05:00.000Z"
    }
  }
}
```

### Retrieve Paginated Tasks (`GET /api/tasks`)

**Response (`200 OK`)**:
```json
{
  "success": true,
  "data": {
    "tasks": [
      {
        "_id": "676f1a2b3c4d5e6f7a8b9c01",
        "user": "676f1a000000000000000001",
        "title": "Design onboarding modal",
        "description": "Add responsive spacing and keyboard Escape support.",
        "status": "todo",
        "priority": "high",
        "dueDate": "2026-12-30T00:00:00.000Z",
        "createdAt": "2026-12-28T10:00:00.000Z",
        "updatedAt": "2026-12-28T10:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 1,
      "totalPages": 1
    }
  }
}
```

### Retrieve Task Summary (`GET /api/tasks/summary`)

**Response (`200 OK`)**:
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

## Error Responses

JSON bodies are limited to 100 KiB. Malformed JSON returns `400` with the message `Invalid JSON payload`. Bodies above the limit return `413` with `Request payload too large`. Both responses include `success: false`.

### Validation Failure (`400 Bad Request`)
```json
{
  "success": false,
  "message": "Due date must be a valid YYYY-MM-DD calendar date",
  "errors": [
    {
      "field": "dueDate",
      "message": "Due date must be a valid YYYY-MM-DD calendar date"
    }
  ]
}
```

### Unauthenticated Request (`401 Unauthorized`)
```json
{
  "success": false,
  "message": "Authentication required. Please sign in."
}
```

### Resource Not Found (`404 Not Found`)
Returned for both nonexistent task IDs and tasks owned by another user:
```json
{
  "success": false,
  "message": "Task not found"
}
```
