# To-Do API (BeTechified Backend Development Week 3 & 4)

A Node.js & Express REST API for managing To-Do items, configured for deployment on Render.

## Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | API info & available routes |
| `GET` | `/health` | Health check |
| `GET` | `/todos` (or `/api/todos`) | List all todos (optional `?completed=true\|false`) |
| `GET` | `/todos/:id` | Get a single todo by ID |
| `POST` | `/todos` | Create a todo (`{ "title": "...", "description": "..." }`) |
| `PUT` / `PATCH` | `/todos/:id` | Update a todo |
| `DELETE` | `/todos/:id` | Delete a todo |

## Local Development

```bash
npm install
npm start
```

## Render Deployment Settings

- **Environment:** `Node`
- **Branch:** `main`
- **Build Command:** `npm install`
- **Start Command:** `node app.js`
- **Plan:** `Free`
- **Environment Variable:** `PORT=3000` (Render also automatically injects `PORT`)
