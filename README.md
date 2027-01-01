# Pharma Restock

Pharma Restock is a multi-shop medicine restocking platform. Shop owners and their
staff manage shops, employees, and company representatives, and submit medicine
restock orders to pharmaceutical companies, while system admins manage the
medicine/company catalog and platform-wide users.

The project is a monorepo with two apps:

```
PharmaRestock/
├── client/   Next.js (App Router) frontend
└── server/   Spring Boot REST API
```

See [`client/README.md`](client/README.md) and [`server/README.md`](server/README.md)
for setup instructions specific to each app.

## Tech stack

**Frontend** (`client/`)
- Next.js 16 (App Router) + React 19, TypeScript
- NextAuth (credentials provider, JWT sessions)
- TanStack Query (React Query) for data fetching/caching
- React Hook Form + Zod for forms and validation
- Tailwind CSS, Radix UI primitives, shadcn-style components
- Axios, SweetAlert2, React Toastify

**Backend** (`server/`)
- Spring Boot (Java 17), Spring Web MVC, Spring Security
- Spring Data JPA + PostgreSQL
- Flyway for database migrations
- JWT (jjwt) for access/refresh tokens
- MapStruct for DTO/entity mapping
- Spring Mail + Brevo (Sendinblue) for transactional email
- springdoc-openapi for API documentation (Swagger UI)

## Core domain features

- **Authentication**: signup with email verification, credential login (including a
  one-time login using the email verification token), JWT access/refresh tokens,
  forgot/reset password, change password.
- **Roles & permissions**: `SUPER_ADMIN`, `ADMIN`, `SHOP_OWNER`, `SHOP_MANAGER`,
  `SHOP_SALESPERSON_MANAGER`, `SHOP_SALESPERSON`, each mapped to a fixed set of
  permissions (shop, employee, order, medicine/company, user management).
- **Shops**: create/view/delete shops, manage shop employees and their roles, and
  manage medicine company representatives attached to a shop.
- **Medicine restock orders**: shop staff build a restock cart/order against a
  medicine company and its representative, and move it through
  Draft → Pending → Approved → Delivered/Cancelled.
- **Catalog management**: admins manage medicine companies and medicines.
- **Admin area**: system members (admins), shop owners, all shops, and the
  medicine/company catalog, plus an admin dashboard with overview stats.

## Repository

```
git clone https://github.com/Rafiul-Islam/Pharma-Restock.git
```

Run the backend (`server/`) and the frontend (`client/`) separately, each following
its own README.
