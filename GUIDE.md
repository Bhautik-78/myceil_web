## 1. Overview of the Frontend Tech Stack

## Next.js 16

Next.js is a modern React framework that provides:

SSR (Server-Side Rendering) for fast initial load

RSC (React Server Components) to improve performance

File-based routing

API routes (optional)

Built-in optimizations (bundling, code splitting)

We use it because it gives us:

Faster pages than AngularJS

Better SEO for public pages

Secure server-side auth handling

Scalable architecture for large enterprise apps

Better integration with React 19



## React (v19)

Used for building UI components.
 We write:

Functional components

Hooks

Client & Server components depending on use-case

TypeScript

Strict typing across the codebase ensures:

Fewer bugs

Easier code navigation

Safer refactoring

Redux Toolkit

Our global state manager.
 Used for:

Auth session state

User roles & RBAC permissions

UI state (sidebar collapsed, theme)

Global modals

We do NOT use Redux for server data.



## Tailwind CSS

CSS framework, 

Tailwind config file located in / tailwind.config.ts 



Shadcn + Custom UI Components

Our UI component system.
 Lives under:

components/ui/

TanStack Table

Used for:

Data tables

Pagination

Sorting & filtering

Bulk actions

## Vitest

Write unit test cases



## Playwrite

End to End Test cases

## 2. Local Development Setup

Requirements

Install:

Node.js ≥ 25

pnpm ≥ 10

Git

VSCode (recommended)

VSCode extensions:

ESLint

Prettier

Tailwind IntelliSense

TypeScript Plugin

Clone & Setup

git clone <repository-url>

cd mmmweb-frontend

pnpm install

pnpm dev



Visit:
 http://localhost:3000

Environment Variables

Create .env.local:







## 3. Folder Structure Explained

app/

  (public)/         → Pages visible to everyone

  (auth)/           → Login, reset password

  (dashboard)/  → Private authenticated area (SSR protected)

    pkg/            → Feature module

    rel/            → Another module

components/

  ui/               → Buttons, inputs, modals

  layout/           → Sidebar, header

  data-table/       → Shared table system

store/              → Redux Toolkit store + slices

hooks/              → Reusable custom hooks

lib/                → API client, requestContext, utils

styles/             → Global CSS



# How to think about this structure

Features go inside app/(app)/featureName/

Shared components go into components/

Global state lives in store/

Networking logic in lib/axios.ts

If you’re adding a new feature called “workflow”:

app/(app)/workflow/

  page.tsx

  components/

  hooks/

  services/

  types.ts







## 4. Development Guidelines

1. Use Server Components when possible

Use them for:

Initial page rendering

Auth validation

Loading lookup data

2. Use Client Components only when needed

Use client components for:

Data tables

Forms

User interactions

How to mark a file as client:

'use client'







3. Follow naming conventions

Components: kebab-case

Hooks: useSomething

Files: kebab-case

Types: SomethingType

4. Avoid deep imports

Do NOT do this:

import Button from '../../../../../components/ui/Button'



Always use:

import { Button } from '@/components/ui/button'



5. Strict typing everywhere

Always create types.ts in each feature.

6. Keep features isolated

A feature must NOT depend on another feature directly.
Only shared modules or store are allowed.





5. How to Build Your First Feature

Example: Adding the Package Management module.

Step 1 — Create folder

app/(app)/pkg/



## Step 2 — Create server page

page.tsx



Fetch session, fetch lookups.

Step 3 — Create client component

PackageList.tsx



Rendering datatable.

Step 4 — Add React Query hooks

hooks/usePackageList.ts



Step 5 — Add service file

services/package.service.ts



Step 6 — Define types

types.ts





## 6. Coding Standards

Do

Use TypeScript interfaces & zod validation

Write reusable UI components

Prefer composition over inheritance

Keep files small and focused

Use server components for initial data

Do NOT

Write business logic inside components

Mix API calls directly in UI

Store tokens in localStorage

Use jQuery

Copy/paste long code blocks





7. Common Commands

Start dev server

pnpm dev



Build for production

pnpm build



Lint code

pnpm lint



Type-check

pnpm type-check


This document will keep expanding as the project grows.

