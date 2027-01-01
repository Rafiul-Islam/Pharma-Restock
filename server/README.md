# Pharma Restock — Server

REST API for Pharma Restock, built with **Spring Boot** (Java 17). It backs the
[`client`](../client) Next.js app.

## Tech stack

- **Spring Boot** (Spring Web MVC, Spring Security) — Java 17
- **Spring Data JPA** + **PostgreSQL**
- **Flyway** — database migrations
- **jjwt** — JWT access/refresh tokens
- **MapStruct** — entity/DTO mapping
- **Spring Mail** + **Brevo (Sendinblue) SDK** — transactional email (signup
  verification, password reset, cart delivery notifications)
- **springdoc-openapi** — OpenAPI/Swagger UI
- **Lombok**

## Getting started

### Prerequisites

- Java 17
- Maven (or use the bundled `./mvnw` / `mvnw.cmd`)
- PostgreSQL

### Setup

1. Create a PostgreSQL database for the app (the Flyway Maven plugin's config in
   `pom.xml` defaults to a local `pharma_restock` database).

2. Copy the env example and fill in the values:

   ```bash
   cp .env.example .env
   ```

   | Variable                                                              | Description                                    |
   |------------------------------------------------------------------------|-------------------------------------------------|
   | `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`                | PostgreSQL connection                            |
   | `JWT_SECRET`                                                            | Secret used to sign JWTs                         |
   | `JWT_ACCESS_TOKEN_EXPIRATION_IN_SEC` / `_IN_MS`                         | Access token lifetime                            |
   | `JWT_REFRESH_TOKEN_EXPIRATION_IN_SEC`                                   | Refresh token lifetime                           |
   | `SIGNUP_AND_RESET_PASSWORD_EMAIL_VERIFICATION_JWT_TOKEN_EXPIRATION_IN_SEC` | Lifetime of the signup/reset verification token |
   | `APP_FRONTEND_BASE_URL`                                                 | Frontend URL, used to build links in emails      |
   | `SIGNUP_EMAIL_*`, `RESET_PASSWORD_EMAIL_*`, `CART_DELIVERY_EMAIL_*`     | From-address, subject, and send channel for each email type |
   | `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`              | SMTP settings (used when an email is sent via SMTP) |
   | `BREVO_API_KEY`                                                         | API key for Brevo (used when an email is sent via Brevo) |
   | `APP_MAIL_SYSTEM_MEMBER_SUPER_ADMIN_EMAIL` / `_PASSWORD`                | Seeded super-admin login                         |
   | `APP_MAIL_SYSTEM_MEMBER_ADMIN_EMAIL` / `_PASSWORD`                      | Seeded admin login                               |

3. Run the app:

   ```bash
   ./mvnw spring-boot:run
   ```

   The API runs on **port 8082** with context path **`/api`** (see
   `application.yaml` / `application-dev.yaml`), i.e. `http://localhost:8082/api`.
   Database migrations (Flyway) run automatically on startup.

### Other commands

```bash
./mvnw clean install   # build
./mvnw test             # run tests
```

## API documentation

springdoc-openapi is on the classpath, so interactive API docs are available once
the app is running, under the `/api` context path (Swagger UI).

## Project structure

Organized by domain module under `src/main/java/com/server/`:

```
auth/                  signup, login (incl. login via email-verification token),
                       token refresh, forgot/reset password, JWT/security config
user/                  users, roles & permissions, current-user profile
shop/                  shops, shop employees, medicine company representatives
medicine/              medicine companies and medicines (catalog)
medicine_restock_cart/  restock carts/orders placed by a shop against a company
admin/                 system-admin endpoints (system members, etc.)
health_check/          simple health endpoint
common/                shared DTOs, exceptions, filters, enums, validation, config
```

## Data model highlights

- **Roles**: `SUPER_ADMIN`, `ADMIN`, `SHOP_OWNER`, `SHOP_MANAGER`,
  `SHOP_SALESPERSON_MANAGER`, `SHOP_SALESPERSON` — each granted a fixed set of
  permissions (shop, shop employee, shop order, medicine/medicine company, and
  user permissions), seeded in `V2__Insert_Initial_Data.sql`.
- **Medicine restock order statuses**: `DRAFT`, `PENDING`, `APPROVED`,
  `CANCELLED`, `DELIVERED`.
- Migrations live in `src/main/resources/db/migration/` and run automatically via
  Flyway on startup.
