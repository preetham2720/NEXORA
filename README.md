# NEXORA

NEXORA is a project-management dashboard UI built with React. It includes a sign-in screen and a dashboard with project summary cards, a sidebar, a profile area, and a weekly activity graphic. A small Express server provides a demo login endpoint.

## Features

- Responsive sign-in page with email and password validation.
- Password visibility toggle.
- Dashboard route at `/dashboard`.
- Sidebar, profile/search area, summary cards, and weekly activity graphic.
- Express `POST /login` endpoint for the demo sign-in flow.

The dashboard values and activity graphic are currently static. Search and sidebar items are presentation-only and are not connected to project data or separate pages.

## Tech stack

- React 19 and React Router
- Vite
- Tailwind CSS 4
- Axios
- Node.js and Express 5

## Requirements

- Node.js and npm

## Run locally

Start the backend in one terminal:

```bash
cd backend
npm install
node index.js
```

The API listens on `http://localhost:8000`.

Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

Use the demo credentials to sign in:

| Field | Value |
| --- | --- |
| Email | `test@gmail.com` |
| Password | `12345` |

The login form sends these values to `POST http://localhost:8000/login`. A successful response navigates to `/dashboard`.

## Available frontend scripts

Run these commands from the `frontend` directory:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `frontend/dist`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Project structure

```text
NEXORA/
|-- backend/
|   |-- index.js             # Express server and demo login endpoint
|   `-- package.json
`-- frontend/
    |-- public/               # Static public assets
    `-- src/
        |-- assets/           # Login, logo, and graph images
        |-- components/       # Login and dashboard UI components
        |-- App.jsx           # Sign-in page
        |-- main.jsx          # App entry point and routes
        `-- index.css         # Global styles and Tailwind import
```

## Demo authentication note

The backend currently checks credentials hard-coded in `backend/index.js` and does not use a database, password hashing, or session/token authentication. This is for local demonstration only and is not suitable for production. The frontend also points directly to `http://localhost:8000/login`; configure an environment-based API URL before deploying.
