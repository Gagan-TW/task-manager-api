# Task Manager API (Node.js, No Frameworks)

A lightweight REST API that manages tasks using **pure Node.js HTTP modules** (no Express).  
I am a technical writer who is actively learning backend development, and building this API helped me understand how data moves through real systems.

For me, API development is where backend concepts started to click: request flow, route handling, validation, status codes, and clean module boundaries.

## Why This Project Stands Out

- Built from first principles using Node's native `http` server.
- Uses a layered structure (`routes -> controller -> service -> data`) common in production codebases.
- Demonstrates CRUD API design and proper HTTP status usage.
- Easy to run and test with curl/Postman in under 2 minutes.

## My Learning Journey

- Background: technical writing with a strong focus on clarity and structure.
- Current goal: become strong in backend engineering fundamentals.
- What changed for me: building APIs made abstract backend ideas practical and understandable.
- What I practiced here: translating requirements into routes, handling JSON safely, and organizing code for readability.

## Tech Stack

- Node.js
- Native `http` module
- CommonJS modules
- In-memory data store (array)

## Project Structure

```text
task-manager-api/
  server.js
  controller/
    taskController.js
  data/
    tasks.js
  routes/
    taskRoutes.js
  services/
    taskService.js
  utils/
    parseBody.js
    sendJSON.js
  validators/
    taskValidator.js
```

## Architecture Snapshot

```text
Client
  -> Routes (taskRoutes)
  -> Controller (taskController)
  -> Service (taskService)
  -> Data (tasks array)
  -> JSON Response (sendJSON)
```

## API Endpoints

Base URL: `http://localhost:3001`

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| POST   | `/tasks`      | Create a new task     |
| GET    | `/tasks`      | Get all tasks         |
| GET    | `/tasks/:id`  | Get task by id        |
| PUT    | `/tasks/:id`  | Update task title     |
| DELETE | `/tasks/:id`  | Delete task by id     |

## Quick Start

1. Ensure Node.js is installed.
2. Open terminal in the project folder containing `server.js`.
3. Run:

```bash
node server.js
```

If you are in the parent folder one level above this project, run:

```bash
node task-manager-api/server.js
```

You should see:

```text
Server is running on http://localhost:3001
```

## Test with curl

### 1) Get all tasks

```bash
curl http://localhost:3001/tasks
```

### 2) Create a task

```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Ship v1"}'
```

### 3) Get task by id

```bash
curl http://localhost:3001/tasks/1
```

### 4) Update task title

```bash
curl -X PUT http://localhost:3001/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Ship v1.1"}'
```

### 5) Delete task

```bash
curl -X DELETE http://localhost:3001/tasks/1
```

## Engineering Notes

- IDs are currently generated as `tasks.length + 1`.
- Data persistence is in-memory (resets on server restart).
- `createdAt` uses ISO 8601 timestamps.

## What Recruiters Can Evaluate Here

- Understanding of backend fundamentals without framework abstraction.
- API design clarity and separation of concerns.
- Maintainable folder layout and modular code habits.
- Ability to communicate implementation and trade-offs.
- Strong documentation mindset from technical writing, applied to engineering work.

## Suggested Next Improvements

- Add persistent storage (SQLite/PostgreSQL/MongoDB).
- Add tests (Jest + Supertest).
- Add request logging and centralized error handling.
- Add pagination/filtering for `GET /tasks`.
- Add authentication (JWT) for protected routes.

## Author

Built by Gagandeep Kaur.

I come from a technical writing background and I am continuously exploring backend development.
This project reflects my hands-on learning journey where API building is making a real difference in my understanding of software systems.
