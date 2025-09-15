

# 🧭 Full Project Guide – Next.js (Frontend + Backend)

This repo uses **Next.js App Router** with a clean split between **frontend UI** and **backend API**.  
It demonstrates schema validation with **Zod**, thin API routes, services/repositories, and minimal client JS.

---

## 📂 High-Level Structure

```
src/
  app/
    api/
      events/
        config.ts            # API route config (runtime = nodejs, caching)
        route.ts             # API controllers (GET, POST) with try/catch

    create/
      page.tsx               # UI form to create a new event (POST /api/events)

    layout.tsx               # Root layout (HTML shell + metadata)
    page.tsx                 # Homepage: SSR list + client search
    globals.css              # Global styles (Tailwind/Resets)

  components/                # (Recommended) Shared UI components
    EventCard.tsx            # Single event display (title, date, location)
    SearchEvents.tsx         # Client component: search input + filtering
    CreateEventForm.tsx      # Event creation form (calls /api/events)

  data/
    events.json              # File-based persistence (dev/demo)

  lib/
    env.ts                   # Typed env loader (zod-validated)
    logger.ts                # Logger wrapper (console/pino)
    fs-atomic.ts             # Atomic JSON read/write helpers

  schemas/
    events.schema.ts         # Zod validation (CreateEvent, SortQuery)

  server/                    # Server-only business & persistence
    repositories/
      events.file.repo.ts    # File repo (read/write events.json)
      # events.prisma.repo.ts  (future) Prisma/Postgres implementation
    services/
      events.service.ts      # Business logic (sort, create, validation)

  types/
    events.ts                # Shared types (EventItemI, SortBy)
    http.ts                  # Common API error/response shapes

  utils/
    sort.ts                  # Pure sort helpers (date vs title length)
    dates.ts                 # Date parsing/formatting helpers
```

> Tip: Keep everything under `src/` to keep the root clean and TS-friendly.

---

## 🧠 Architectural Flow

```mermaid
flowchart TD
  UI[Next.js Pages/Components] -->|fetch| API[/api/events (route.ts)]
  API --> Service[events.service.ts]
  Service --> Repo[events.file.repo.ts]
  Repo --> JSON[(data/events.json)]
```

- **Frontend (App Router)**: server-rendered by default; only the search input is a **client component**.
- **Backend (API Routes)**: routes are **thin** (HTTP only), call services for business rules.
- **Validation**: centralised in **Zod** schemas (reusable by route & service).
- **Persistence**: JSON file for dev; swap repo to Prisma later without touching routes/services.

---

## 🖼 Frontend Details

### Pages
- **`src/app/page.tsx`** – Loads events on the **server**, renders the list, and mounts a tiny **client** component for search filtering by title.
- **`src/app/create/page.tsx`** – Form to create an event (title, description, date, location). Calls **POST `/api/events`**. Client-side validation optional; server validation mandatory.


---

## ⚙️ Backend Details

### API Handlers
- **`GET /api/events`**
  - Query: `?sort=date` or `?sort=title` (default `title` = title length, shortest first).
  - Returns sorted events.

- **`POST /api/events`**
  - Validates body with Zod:
    - `title` required; **must end with at least one emoji**.
    - `date` required; must be a valid date.
    - `location` required; stored **UPPERCASE** (schema transform).
    - `description` optional; defaults to empty string.
  - On success, appends to `data/events.json` and returns the new event (`201`).

### Error Handling
- Routes wrapped in **`try/catch`**.
- Standard error payload:
  ```json
  { "error": "Message", "details": { "fieldErrors": { ... } } }
  ```
- Server logs via `console.error` (swap for pino/winston if needed).

### Sorting Logic
- Implemented in `utils/sort.ts` and used by service:
  - `sortBy === "date"` → earliest first.
  - otherwise → by **title length** (shortest first).

---

## 🔐 Validation (Zod)

`schemas/events.schema.ts` centralises validation:

- `CreateEventSchema`
  - `title`: `.trim().min(1)` + `.refine(endsWithEmoji)`
  - `date`: valid parsable date
  - `location`: `.trim().min(1).transform(toUpperCase)`
  - `description`: optional default `""`
- `SortQuerySchema`
  - `sort`: enum `"date" | "title"` default `"title"`

Using `safeParse` returns structured errors you can pass to the client.

```

---

## 🗃 Data File

`src/data/events.json` (example)
```json
[
  { "id": "1", "title": "AI Summit 🤖", "description": "Tech conf", "date": "2025-11-12", "location": "LONDON" },
  { "id": "2", "title": "E‑commerce Bootcamp 🚚", "description": "Hands-on", "date": "2025-12-01", "location": "MANCHESTER" },
  { "id": "3", "title": "Tech Talk ☕", "description": "Meet & greet", "date": "2025-09-22", "location": "PARIS" }
]
```

---

## 🚀 Run Locally

1. Install deps
```bash
npm install
```
2. Dev server
```bash
npm run dev
```
3. Open
- App: http://localhost:3000
- API: http://localhost:3000/api/events


---

## ✅ Summary

- **Frontend**: Next.js App Router with SSR pages, tiny client components for interactivity.
- **Backend**: Thin API routes, Zod validation, services/repositories, atomic file persistence.
- **Clean separation** → easy to test, extend, and swap storage.