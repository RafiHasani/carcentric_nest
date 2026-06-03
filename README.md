# 🛠️ CarCentric API — NestJS Car Rental Backend Engine

This directory houses the core business logic, relational databases, and search clusters powering CarCentric. The backend is designed as an enterprise car rental service layer handling real-time fleet availability, double-booking prevention, and secure client access.

## 🧰 Tech Stack & Tools
* **Core Framework**: NestJS (TypeScript) with modular Dependency Injection.
* **Relational Database**: PostgreSQL mapped via **TypeORM** schema migrations.
* **Search Engine Engine**: **Elasticsearch** for near-real-time fuzzy vehicle catalog browsing.
* **Security & Auth**: Passport.js processing Stateless JSON Web Tokens (JWT).

## ⚡ Core Implementations

### 1. Unified Fleet Search Pipeline (Elasticsearch)
* Custom NestJS module wrapping `@nestjs/elasticsearch` for car catalog queries.
* Automated indexing synchronization linking TypeORM database modifications (e.g., adding a car, updating prices) directly to Elasticsearch index clusters.

### 2. Guarded Security Context (JWT Auth)
* Stateless authentication verifying Bearer tokens injected into HTTP authorization request headers.
* Custom `JwtAuthGuard` wrappers shielding rental reservation records and personal cross-platform theme preference syncing.

### 3. Core Rental Booking Engine
* Database-level transactional isolation levels designed to completely eliminate race conditions and double-booking of a vehicle during simultaneous user checkout events.
* State machine tracking vehicle reservations smoothly through `Pending`, `Confirmed`, `Active (Picked Up)`, and `Completed` scopes.

### 4. Cross-Origin (CORS) Capabilities
* Dynamic CORS configurations written within `main.ts` verifying Flutter Web local rendering instances while preserving endpoint security controls.

## 🗺️ Architectural Scale Roadmap
* **Geospatial Vehicle Tracking**: Integrating Redis `GEOADD` blocks to map and query active multi-city vehicle fleets instantly based on a user's location coordinates.
* **Session & Availability Caching**: Migrating active JWT checks and "currently available vehicles per city" over to Redis instances to drastically decrease database lookup overhead.

## 🚀 Local Deployment Setup

### 1. Prerequisites
Ensure you have Node.js (v18+) and Docker Desktop running locally.

### 2. Environment Setup
Create a `.env` file in the root of this folder:
```env
JWT_SECRET=your_super_secure_secret_key
DATABASE_URL=postgres://user:pass@localhost:5432/carcentric_db
ELASTICSEARCH_NODE=http://localhost:9200
```

### 3. Spin up Infrastructure
Launch the PostgreSQL and Elasticsearch containers via Docker Compose:
```bash
docker-compose up -d
```

### 4. Run the NestJS Server
```bash
npm install
npm run start:dev
```

## 🛠️ API Documentation


| Endpoint | Method | Security | Description |
| :--- | :--- | :--- | :--- |
| `/api/v1/auth/register` | `POST` | Public | Registers a new customer into PostgreSQL. |
| `/api/v1/auth/login` | `POST` | Public | Signs in user; yields the active JWT bearer token. |
| `/api/v1/search` | `GET` | Public | Fires fuzzy search terms to the Elasticsearch fleet index. |
| `/api/v1/bookings` | `POST` | Protected (JWT) | Reserves a rental car utilizing ACID TypeORM transactions. |
| `/api/v1/user/theme` | `PATCH` | Protected (JWT) | Synchronizes user theme preferences globally. |
