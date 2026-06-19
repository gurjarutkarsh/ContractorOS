# Contractor OS — MP Tender Assistant

A personalized tender matching platform for Madhya Pradesh government contractors. Contractors create a profile and get matched against open tenders based on district, contractor class, work category, and budget — with saved tenders, filters, and an expiring-soon view.

## Tech Stack

**Backend**
- Java 21, Spring Boot 3
- Spring Web, Spring Data JPA, Spring Security + JWT
- PostgreSQL
- Flyway (database migrations)
- Maven

**Frontend**
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Axios

## Features

- JWT-based authentication (register/login) with role-based access (CONTRACTOR / ADMIN)
- Contractor profile management (company, district, contractor class, max tender value)
- Admin tender management (create, edit, delete) via a dedicated admin UI
- Public tender browsing with filters (district, work category, contractor class, max cost)
- Matching score algorithm — scores tenders 0–75 based on district, contractor class, and budget fit
- Recommended tenders view (score ≥ 40)
- Save / unsave tenders
- Expiring-soon view (configurable day window)

## Project Structure

```
ContractorOS/
├── src/                          # Spring Boot backend
│   └── main/java/com/contractoros/tender_assistant/
│       ├── config/                # Security & app configuration
│       ├── controller/            # REST endpoints
│       ├── dto/                   # Request/response objects
│       ├── entity/                # JPA entities
│       ├── exception/             # Custom exceptions + global handler
│       ├── repository/            # Spring Data JPA repositories
│       ├── security/              # JWT filter & auth services
│       └── service/                # Business logic
├── src/main/resources/db/migration/  # Flyway SQL migrations
└── frontend/                     # React + TypeScript frontend
    └── src/
        ├── api/                   # Axios API client functions
        ├── components/            # Reusable UI components
        ├── context/                # Auth context (global state)
        ├── pages/                 # Route-level page components
        └── types/                  # TypeScript interfaces
```

## Running Locally

### Prerequisites
- Java 21
- Node.js 18+
- PostgreSQL 15+

### Backend Setup

1. Create a PostgreSQL database and user:
```sql
CREATE DATABASE mp_tender_db;
CREATE USER mp_tender_user WITH PASSWORD 'mp_tender_pass';
GRANT ALL PRIVILEGES ON DATABASE mp_tender_db TO mp_tender_user;
```

2. Run the backend (Flyway migrations run automatically on startup):
```bash
./mvnw spring-boot:run
```

The API runs on `http://localhost:8080`.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` (Vite proxies `/api/*` requests to the backend automatically).

## Default Test Accounts

| Role | Email | Password |
|---|---|---|
| Contractor | contractor1@mp.com | password123 |
| Admin | admin2@contractoros.com | admin123 |

## API Overview

```
POST   /api/auth/register
POST   /api/auth/login

GET    /api/profile
POST   /api/profile
PUT    /api/profile

GET    /api/tenders                  (public, filterable)
GET    /api/tenders/{id}             (public)
GET    /api/tenders/expiring-soon    (public)
POST   /api/tenders                  (admin only)
PUT    /api/tenders/{id}             (admin only)
DELETE /api/tenders/{id}             (admin only)

GET    /api/match/all
GET    /api/match/recommended

POST   /api/saved-tenders/{tenderId}
GET    /api/saved-tenders
DELETE /api/saved-tenders/{tenderId}

GET    /api/work-categories
```

## Roadmap

- [ ] Bulk tender import (CSV)
- [ ] Many-to-many work category matching (currently single-category)
- [ ] Docker Compose setup
- [ ] Production secrets management
