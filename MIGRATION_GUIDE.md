# VEL Pharmacy College — Astro SSR + Strapi v5 + PostgreSQL Migration Guide

This repository now contains the full conversion of the VEL Pharmacy College website from PHP + JSON into:
- **`frontend/`**: **Astro (SSR)** using `@astrojs/node` (`output: 'server'`)
- **`cms-strapi/`**: **Strapi v5 CMS** configured with **PostgreSQL (`pg`)**
- **`cms-strapi/seed-data/`**: Original JSON datasets automatically seeded into PostgreSQL on first Strapi boot

---

## 1. Architecture Overview

| Layer | Directory | Purpose |
| :--- | :--- | :--- |
| **Frontend (Astro SSR)** | `frontend/` | Serves all public routes (`/`, `/about-us`, `/leadership`, `/courses`, `/faculties`, `/facilities`, `/highlights`, `/student-corner`, `/anti-ragging`, `/contact-us`, `/enquiry`, `/sitemap.xml`, `/404`). Fetches live content from Strapi REST API and falls back to `frontend/src/data/fallback/` if Strapi is offline. |
| **CMS (Strapi v5)** | `cms-strapi/` | Headless CMS managing `site-setting`, `seo-config`, `syllabus-curriculum`, `page-content`, `faculty`, `enquiry`, and `grievance` collections. |
| **Database (PostgreSQL)** | Local PostgreSQL (`vpc_strapi`) | Primary relational data store for all Strapi content types, media metadata, admin users, admission enquiries, and confidential grievance reports. |

---

## 2. PostgreSQL Setup (Windows)

1. Install **PostgreSQL** on Windows (e.g. PostgreSQL 16/17).
2. Create the database `vpc_strapi` (using pgAdmin or `psql`):
   ```sql
   CREATE DATABASE vpc_strapi;
   ```
3. Verify `cms-strapi/.env` matches your PostgreSQL credentials:
   ```env
   DATABASE_CLIENT=postgres
   DATABASE_HOST=127.0.0.1
   DATABASE_PORT=5432
   DATABASE_NAME=vpc_strapi
   DATABASE_USERNAME=postgres
   DATABASE_PASSWORD=postgres
   DATABASE_SSL=false
   ```

---

## 3. Start Strapi CMS (Auto-Migrates & Seeds PostgreSQL)

```powershell
cd cms-strapi
npm.cmd run develop
```

On first startup, `cms-strapi/src/index.ts`:
- Automatically creates all tables in PostgreSQL (`vpc_strapi`)
- Enables Public API permissions (`find`/`findOne` on content types, `create` on `enquiry` & `grievance`)
- Automatically seeds all pages, 26 faculty profiles, NEP 2020 syllabus, and SEO/GEO/AEO config from `cms-strapi/seed-data/`

Open the Strapi Admin Panel at `http://localhost:1337/admin` to create your administrator account and manage content.

---

## 4. Start Astro SSR Frontend

Copy `frontend/.env.example` to `frontend/.env` (optional if using default `http://127.0.0.1:1337`):

```powershell
cd frontend
npm.cmd run dev
```

Open `http://localhost:4321/` to view the Astro SSR website.

For production:
```powershell
cd frontend
npm.cmd run build
node dist/server/entry.mjs
```
