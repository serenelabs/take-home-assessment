# Setup Guide (Pulse Platform Assessment)

## Prerequisites

- Node.js v16+
- npm (or yarn)

## Quick Start

### 1) Backend

From the `backend` folder:

```bash
npm install
npm start
```

Backend runs at:

- `http://localhost:5000`

Health check:

- `GET http://localhost:5000/api/health`

### 2) Frontend

From the `frontend` folder:

```bash
npm install
npm run dev
```

Frontend runs at:

- `http://localhost:3000`

## Notes

- The frontend uses a Vite dev-server proxy so calls to `/api/*` are forwarded to `http://localhost:5000`.
- MetaMask UI is present in the header but is **not part of the assessment**.

## Troubleshooting

- If the frontend shows API errors:
  - Confirm the backend is running on port `5000`.
  - Confirm the frontend is running on port `3000`.
- If ports are in use:
  - Stop the conflicting process or change ports in `backend/server.js` (backend) and `frontend/vite.config.js` (frontend).
