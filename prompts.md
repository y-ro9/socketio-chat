# Prompts.md — Prompt Engineering Strategy (Track B)

## Approach

AI assistance was used across **architecture, implementation, debugging, and deployment** phases. My prompting strategy followed a phased, constraint-driven approach where each prompt mapped to a specific sprint requirement (Phase 1 / 2 / 3) to keep outputs verifiable against the brief.

---

## Prompt 1 — Architecture Planning

**Prompt:**
> "Design a Socket.io-based real-time chat following Sprint 12 Track B requirements. Phase 1: basic broadcast. Phase 2: session identity + typing indicator. Phase 3: room isolation across 2+ channels. Use Express backend + React (Vite) frontend. Output file structure and event contracts."

**Result:** 2-folder layout (`server/` + `client/`) and event contract (`join-room`, `message`, `typing`, `room-users`).

---

## Prompt 2 — Backend event handlers

**Prompt:**
> "Write Express + Socket.io backend with a `join-room` handler that calls `socket.join(room)` and emits `room-users` only to that room. Messages must broadcast via `io.to(room).emit`. Typing must use `socket.to(room).emit` (exclude sender). Include CORS config."

**Result:** Verified room isolation via `io.to(room)` vs `socket.to(room)`.

---

## Prompt 3 — React 18 StrictMode duplicate socket fix

**Prompt:**
> "My React 18 StrictMode client is opening two socket connections. Show the correct `useEffect` pattern with `useRef` and a cleanup that disconnects the socket."

**Result:** `useRef` for socket instance + `return () => socket.disconnect()` in cleanup.

---

## Prompt 4 — Typing debounce

**Prompt:**
> "Implement typing indicator: emit `typing: true` on each keystroke, but debounce `typing: false` by 1500ms after the last keystroke. Use `useRef` for the timeout."

**Result:** Debounced typing state transitions, verified in two-tab test.

---

## Prompt 5 — Deployment

**Prompt:**
> "Deploy Express + Socket.io backend to Render free tier and Vite React frontend to Vercel. Backend URL must be injected to frontend via `VITE_BACKEND_URL` env var, with localhost fallback for local dev."

**Result:** Render Web Service + Vercel Project with env var wiring.

---

## Verification Discipline

Every AI-generated snippet was **tested against the demo checklist** (2 browser tabs, cross-room isolation, typing indicator) before being committed. No code was accepted unverified.