## Event Booking App

Full-stack MERN application that lets users explore curated events, authenticate, book seats, and review their reservations. The client is built with Vite/React Router and gracefully handles offline mode by caching sample events and unsynced bookings. The server is an Express/Mongoose API that exposes auth, events, and bookings endpoints.

### Project Structure

- `client/` – React UI (Vite, React Router, Axios, custom context for auth).
- `server/` – Node/Express API (JWT auth, MongoDB via Mongoose).

### Prerequisites

- Node.js 18+
- npm 9+
- MongoDB instance (local or Atlas)

### Environment Variables

Create the following files from the provided examples:

```
server/.env        # copy from server/env.example
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/eventbooking
JWT_SECRET=generate-a-strong-secret
CLIENT_URL=http://localhost:5173

client/.env        # create manually
VITE_API_URL=http://localhost:4000/api
```

> NOTE: If `.env.example` files are ignored in your tool, just create the real `.env` files directly with the values above.

### Install & Run Locally

```bash
# From event-booking-app/
cd server
npm install
npm run dev        # starts Express API on :4000

# In a second terminal
cd ../client
npm install
npm run dev        # starts Vite on :5173
```

Visit http://localhost:5173 to use the app. The client automatically points to the API URL configured in `VITE_API_URL`.

### Seed Sample Events

```bash
cd server
node seedEvents.js
```

This wipes existing events and inserts the latest curated set.

### Feature Highlights

- **Auth flow** – Signup & login with persisted JWT session (localStorage) managed via `AuthContext`.
- **Event browsing** – Search + filter events, fallback to bundled sample data if the API is offline.
- **Bookings** – Server-backed seat reservation with duplicate protection plus offline “quick book” that stores pending requests locally.
- **My Bookings** – Shows live reservations from MongoDB and pending offline bookings with sync attempts when connectivity is restored.
- **Responsive UI** – Redesigned layout, success/error messaging, and accessible buttons for a smoother UX.

### Deployment Guide

1. **Backend (Render / Railway / Fly.io)**
   - Add the repo, set `npm install` & `npm run start` as build/run commands.
   - Configure env vars (`PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`).
   - Enable the `/api/health` endpoint for health checks.

2. **Frontend (Netlify / Vercel / GitHub Pages)**
   - Build via `npm install && npm run build`.
   - Set `VITE_API_URL` to the deployed API base (e.g., `https://your-api.onrender.com/api`).
   - Upload the `client/dist` folder (Netlify/Vercel can build automatically).

3. **Validate**
   - Hit `/api/health` to confirm the API.
   - Run through signup → login → booking → check “My Bookings”.
   - Toggle the API off to confirm offline booking fallback works, then back on to verify sync.

With these steps, you can ship the same smooth experience shown locally onto any free hosting stack.

