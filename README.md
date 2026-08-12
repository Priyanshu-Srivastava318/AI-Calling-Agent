# AI Voice Agent

AI-powered voice calling agent built with **Next.js, NestJS, Fastify and Supabase**.

## Tech Stack

* **Frontend:** Next.js
* **Backend:** NestJS + Fastify
* **Database & Auth:** Supabase
* **Validation:** Zod
* **Voice:** Retell / Telnyx

## Project Structure

```text
apps/
  web/        # Next.js frontend
  api/        # NestJS backend

packages/
  database/   # Supabase migrations
  schemas/    # Shared Zod schemas
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.local.example apps/web/.env.local
```

Add your Supabase credentials to the respective files.

> Never commit `.env` files or expose the Supabase service role key.

### 3. Setup database

Create a Supabase project and run:

```text
packages/database/migrations/0001_init.sql
```

from the Supabase SQL Editor.

### 4. Run locally

```bash
npm run dev:api
npm run dev:web
```

* Web → `http://localhost:3000`
* API → `http://localhost:4000`

## Current Features

* Authentication
* Organization & user management
* AI agent creation/listing
* Contact management
* Dashboard statistics
* Supabase RLS

## Coming Next

* Retell integration
* Telnyx integration
* Voice calling
* Agent configuration
* Deployment

## Development

`main` is protected. Please use a feature branch and open a PR for changes.
