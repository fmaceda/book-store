# BookStore — Trabajo Final

A full-stack Book Store SPA. Only registered users can manage books (CRUD). The frontend is vanilla JavaScript; the backend is Node.js + Express with JWT authentication.

---

## Project structure

```
trabajo-final/
├── apps/
│   ├── api/        # Express REST API
│   └── web/        # Vanilla JS SPA
```

---

## Prerequisites

- **Node.js** v18 or later
- A static file server for the frontend (options listed below)

---

## 1 — Run the API

### Install dependencies

```bash
cd apps/api
npm install
```

### Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Minimum required values in `.env`:

```env
PORT=3002
JWT_SECRET=your-secret-here
JWT_REFRESH_SECRET=your-refresh-secret-here
```

### Start the server

```bash
node --env-file=.env server.js
```

The API will be available at `http://localhost:3002/api/v1`.

> **Note:** Data is stored in memory. Restarting the server resets all users and books.

---

## 2 — Run the frontend

The frontend is a static SPA — it only needs to be served over HTTP (opening `index.html` directly as a `file://` URL won't work due to ES module restrictions).

From the `apps/web` directory:

```bash
cd apps/web
npx serve .
```

Open the URL shown in your terminal (e.g. `http://localhost:3000`).

---

## API reference

Base URL: `http://localhost:3002/api/v1`

### Auth

| Method | Endpoint | Auth required | Description |
|--------|----------|:---:|-------------|
| POST | `/auth/register` | — | Create a new user |
| POST | `/auth/login` | — | Login, returns `accessToken` + `refreshToken` |
| POST | `/auth/refresh` | — | Refresh access token |
| GET | `/auth/me` | ✓ | Get current user profile |

**Register body:**
```json
{ "name": "string", "email": "string", "password": "string" }
```

**Login body:**
```json
{ "email": "string", "password": "string" }
```

**Login response:**
```json
{ "accessToken": "...", "refreshToken": "..." }
```

### Books (all require authentication)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | List all books |
| GET | `/books/:id` | Get a book by ID |
| POST | `/books` | Create a book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

Send the access token in every request header:
```
Authorization: Bearer <accessToken>
```

**Book body example:**
```json
{
  "title": "The Pragmatic Programmer",
  "author": "David Thomas",
  "year": 2019,
  "description": "A guide to software craftsmanship"
}
```

---

## Frontend pages

| Route | Description |
|-------|-------------|
| `/login` | Sign in with email and password |
| `/register` | Create a new account |
| `/books` | View and manage your books (protected) |

Unauthenticated users are redirected to `/login`. Authenticated users are redirected away from `/login` and `/register` to `/books`.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | Vanilla JS (ES Modules), Tailwind CSS (CDN) |
| Backend | Node.js, Express 5 |
| Auth | JWT (access token 15 min, refresh token 7 days) |
| Passwords | bcrypt |
| IDs | UUID v4 |
| Storage | In-memory (no database) |
