# Pharma Restock — Client

Frontend for Pharma Restock, built with [Next.js](https://nextjs.org) (App Router)
and TypeScript. It talks to the [`server`](../server) Spring Boot API.

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **NextAuth** — credentials-based auth, JWT session strategy, access-token refresh
- **TanStack Query** — server-state fetching/caching/invalidation
- **React Hook Form** + **Zod** — forms and schema validation
- **Tailwind CSS** + **Radix UI** — styling and accessible UI primitives
- **Axios** — HTTP client (attaches the session's access token to requests)
- **SweetAlert2** / **react-toastify** — confirmation dialogs and toasts

## Getting started

### Prerequisites

- Node.js
- The [`server`](../server) API running (see its README) and reachable at the URL
  you configure below

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env example and fill in the values:

   ```bash
   cp .env.example .env
   ```

   | Variable                   | Description                                           |
   |-----------------------------|--------------------------------------------------------|
   | `NODE_ENV`                  | `development` / `production`                          |
   | `NEXT_PUBLIC_BASE_API_URL`  | Base URL of the backend API (e.g. `http://localhost:8082/api`) |
   | `NEXTAUTH_URL`               | Public URL of this app (e.g. `http://localhost:3000`)  |
   | `NEXTAUTH_SECRET`            | Secret used by NextAuth to sign/encrypt session tokens |

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```

## Project structure

```
src/
├── app/
│   ├── (auth)/        signin, signup, forgot/reset password, auth error page
│   ├── (user)/
│   │   ├── dashboard/         shop list (users) / admin dashboard (admins)
│   │   ├── shops/              create shop, shop details, employees, representatives, orders
│   │   ├── profile/            current user's profile
│   │   ├── change-password/
│   │   └── admin/               shops, system members, shop owners, medicine companies, medicines
│   ├── api/auth/[...nextauth]/  NextAuth route + auth options
│   ├── actions/                 server actions (sign in/up, password flows, etc.)
│   └── providers/                React Query provider
├── components/         shared UI (shadcn-style `ui/`, ShopCard, PageCard, form fields, layout)
├── constants/            route paths, API endpoints, UI copy/messages per domain
├── lib/                  API client modules (axios), role helpers, utils
└── types/                 shared TypeScript types
```

## Auth notes

- Sign-in supports two flows, both handled by the `credentials` provider in
  `authOptions.ts`:
  - normal email/password → `POST /auth/login`
  - following an `email-verification-token` link (e.g. after signup) →
    `POST /auth/login-with-email-verification-token`
- Session is JWT-based; the access token is refreshed automatically when it is
  close to expiry, and the user is signed out if the refresh token is no longer
  valid.
- Role/permission checks on the client live in `src/lib/roles.ts`, backed by the
  role names in `src/constants/role.ts` (mirrors the backend's `Role` enum).
