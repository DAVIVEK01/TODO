# Taskflow — MERN Stack Todo App

A full-stack Todo application built with MongoDB, Express.js, React.js, and Node.js.

---

## Project Structure

```
todo-app/
├── package.json              ← Root scripts (run both client + server)
│
├── server/                   ← Node.js + Express backend
│   ├── server.js             ← Entry point
│   ├── package.json
│   ├── .env.example          ← Copy to .env and configure
│   ├── models/
│   │   └── Todo.js           ← Mongoose schema
│   └── routes/
│       └── todos.js          ← REST API routes (CRUD)
│
└── client/                   ← React frontend
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js            ← Root component + state management
        ├── App.css           ← Global styles
        ├── services/
        │   └── api.js        ← All API calls (fetch wrappers)
        └── components/
            ├── TodoForm.js   ← Add / Edit form
            ├── TodoList.js   ← Filterable task list
            └── TodoItem.js   ← Single task row
```

---

## Prerequisites

- **Node.js** v18 or higher — https://nodejs.org
- **MongoDB** (choose one):
  - Local: Install from https://www.mongodb.com/try/download/community
  - Cloud: Free cluster at https://www.mongodb.com/atlas (recommended)

---

## Setup & Run

### 1. Install dependencies

```bash
# From the project root
cd todo-app

# Install root dev deps
npm install

# Install server deps
cd server && npm install && cd ..

# Install client deps
cd client && npm install && cd ..
```

### 2. Configure environment

```bash
# In the server/ directory
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000

# Local MongoDB
MONGO_URI=mongodb://localhost:27017/tododb

# OR MongoDB Atlas (replace with your connection string)
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/tododb
```

### 3. Start the application

**Option A — Run both together (recommended):**

```bash
# From project root
npm run dev
```

**Option B — Run separately:**

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm start
```

Open **http://localhost:3000** in your browser.

---

## API Reference

The backend runs on `http://localhost:5000`.

| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | `/api/todos`              | Get all todos        |
| POST   | `/api/todos`              | Create a new todo    |
| PUT    | `/api/todos/:id`          | Update a todo        |
| PATCH  | `/api/todos/:id/toggle`   | Toggle completed     |
| DELETE | `/api/todos/:id`          | Delete a todo        |
| GET    | `/api/health`             | Health check         |

### Example — Create a todo

```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk and eggs","priority":"low"}'
```

---

## Features

- Add tasks with title, description, and priority (low / medium / high)
- Edit any task inline — form switches to edit mode
- Delete tasks with confirmation prompt
- Toggle tasks as complete / incomplete
- Filter tasks: All / Active / Completed
- Toast notifications for all actions
- Fully responsive — works on mobile

---

## Tech Stack

| Layer     | Tech                              |
|-----------|-----------------------------------|
| Database  | MongoDB + Mongoose ODM            |
| Backend   | Node.js + Express.js              |
| Frontend  | React 18 (hooks, components)      |
| Styling   | Pure CSS with custom properties   |
| Fonts     | DM Serif Display + DM Sans        |
| API comm  | Fetch API with proxy config       |

---

## Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill
```

**MongoDB connection refused:**
- Make sure MongoDB is running locally: `mongod --dbpath /data/db`
- Or verify your Atlas connection string is correct

**CORS errors:**
- The server has CORS enabled for all origins in development
- The React proxy (`"proxy": "http://localhost:5000"` in client/package.json) handles API calls transparently
