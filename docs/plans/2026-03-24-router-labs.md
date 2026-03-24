# Router Labs Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Initialize the Vite React app with router, state, and animation libraries, then add home navigation plus `/pixi`, `/gsap`, and `/motion` layout routes.

**Architecture:** Use `createBrowserRouter` with one root layout and three nested lab layouts. Keep the implementation lightweight by storing lab activation state in a small Zustand store and rendering one minimal showcase page under each layout route.

**Tech Stack:** React 19, TypeScript, Vite, react-router-dom, zustand, pixi.js, gsap, motion

---

### Task 1: Install dependencies

**Files:**
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`

Install: `pnpm add react-router-dom zustand pixi.js gsap motion`

### Task 2: Replace starter app shell

**Files:**
- Modify: `src/App.tsx`
- Create: `src/router.tsx`
- Create: `src/routes/RootLayout.tsx`

Implement `RouterProvider` and a root shell with top navigation.

### Task 3: Add lab store and home route

**Files:**
- Create: `src/store/labStore.ts`
- Create: `src/routes/HomePage.tsx`

Track activated labs in Zustand and surface status on the home page.

### Task 4: Add three layout routes

**Files:**
- Create: `src/routes/LabLayout.tsx`
- Create: `src/routes/PixiLayout.tsx`
- Create: `src/routes/GsapLayout.tsx`
- Create: `src/routes/MotionLayout.tsx`

Use nested routes with `Outlet` so each lab can grow independently.

### Task 5: Add minimal showcase pages

**Files:**
- Create: `src/routes/PixiPage.tsx`
- Create: `src/routes/GsapPage.tsx`
- Create: `src/routes/MotionPage.tsx`

Mount one minimal demo per library to confirm imports, lifecycle, and styling.

### Task 6: Refresh global styling and verify

**Files:**
- Modify: `src/index.css`
- Modify: `src/App.css`

Run: `pnpm build`
Run: `pnpm lint`
