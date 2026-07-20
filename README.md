# CRM Frontend

This is the **frontend** of a full-stack CRM system for sales lead management. The companion backend (Spring Boot REST API) lives in a separate repository: [crm-spring-boot](https://github.com/Vinicius-P-M/crm-spring-boot).

## 📖 Overview

A Next.js application that consumes the CRM API to let users log in, browse and create leads, and view aggregated lead data by status — with UI behavior restricted by the logged-in user's role (`COORDENADOR`, `ANALISTA`, `ESTAGIARIO`).

## 🚀 Technologies Used

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**

## 🏗️ Architectural Decisions

### Backend-for-Frontend (BFF) with an `httpOnly` cookie

The Spring Boot API is **stateless and JWT-based**: it never sees a session, only a bearer token per request. This app does not expose that token to the browser at all. Instead:

- The browser only ever talks to this Next.js server (same-origin) — never directly to the Spring Boot API.
- On login, a Server Action calls the Spring Boot API, receives the JWT, and stores it in an `httpOnly` cookie (`lib/session.ts`). JavaScript running in the browser has no access to it, which mitigates token theft via XSS.
- Every subsequent call to the Spring Boot API is made **server-side** (Server Components or Server Actions), reading the token from the cookie and attaching it as `Authorization: Bearer <token>`.
- Because the browser never calls the Spring Boot origin directly, **CORS is not needed** on the backend for this integration.

### Server Components vs. Client Components

The App Router renders **every component on the server by default**. A component only runs in the browser (and ships JavaScript) if it's explicitly marked `"use client"`.

- **Server Components** (no directive) fetch data directly — e.g. `app/(protected)/page.tsx` calls the Spring Boot API and passes the result down as props. They cannot hold state or handle events.
- **Client Components** (`"use client"`) handle interactivity — opening modals, controlling forms, reacting to clicks (`components/HomeClient.tsx`, `components/CriarLeadModal.tsx`, `components/AppShell.tsx`).

This split keeps data-fetching close to the server (fast, no client-side loading spinners for initial page data) while keeping interactive logic where it belongs (the browser).

### Server Actions instead of hand-written API routes

Mutations and on-demand lookups (`actions/auth.ts`, `actions/leads.ts`) are implemented as **Server Actions** (`"use server"`): plain async functions that run on the server but are invoked directly from Client Components, without a separate `app/api/.../route.ts` file. Next.js handles the request/response plumbing (serialization, the network call, error propagation) automatically. They're used for:

- `login` / `logout` — set/clear the session cookie
- `criarLead` — submits the "Criar Lead" form, returns field-level validation errors from the API as-is
- `buscarLead` — fetches full lead details on demand when the user clicks a lead in the list

### Route structure (App Router)

```
app/
  login/page.tsx                    → public login screen
  (protected)/                      → route group: shares one layout, adds nothing to the URL
    layout.tsx                      → Server Component: verifies session, renders nav (AppShell)
    page.tsx                        → Home: recent leads list
    analise-de-dados/page.tsx       → aggregated stats table
proxy.ts                            → runs before rendering; redirects based on session cookie presence
```

The "Criar Lead" and lead-detail screens are **modals**, not routes — they overlay the current page rather than navigating away, matching the product requirement that they return to "the originally open tab" when closed.

### Route protection: two layers

1. `proxy.ts` (Next.js 16's renamed `middleware.ts`) runs on every request at the edge and does a cheap check: does the session cookie exist? If not, redirect to `/login`.
2. `app/(protected)/layout.tsx` does the real check: it calls `GET /api/auth/me` with the token. If the token is invalid or expired, the API returns 401, and the layout redirects to `/login`. This is also how the app learns the user's **role**, used to conditionally disable "Criar Lead" for `ESTAGIARIO`.

## ⚙️ Environment Variables

```bash
SPRING_API_URL=http://localhost:8082
```

Copy `.env.example` to `.env.local` and adjust if the backend runs elsewhere.

## 🛠️ How to Run

1. Make sure the [crm-spring-boot](https://github.com/Vinicius-P-M/crm-spring-boot) API is running (defaults to `http://localhost:8082`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env.local` as described above.
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000).

## 📁 Key Directories

| Path | Purpose |
|---|---|
| `app/` | Routes (App Router) |
| `components/` | Client Components (interactive UI) |
| `actions/` | Server Actions (mutations and on-demand fetches) |
| `lib/` | Server-only helpers: session/cookie handling, the Spring Boot API client, shared types |
