# TradeSphere

A MERN paper-trading application with signup/login, JWT authentication, refresh-token rotation, password hashing and reset support.

## Local development

1. Copy `backend/.env.example` to `backend/.env` and set MongoDB/JWT values.
2. Copy `frontend/.env.example` to `frontend/.env.local`.
3. Install and run the backend: `cd backend && npm install && npm run dev`
4. Install and run the frontend: `cd frontend && npm install && npm start`

## Docker

Copy `backend/.env.example` to `backend/.env`, then run:

```powershell
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3002

## Deployment

- Deploy `backend/` as a Node web service on Render using `render.yaml`.
- Set `FRONTEND_URL` to the deployed Vercel frontend origin.
- Set `MONGO_URL`, `JWT_SECRET`, and `JWT_REFRESH_SECRET` in the Render dashboard.
- Deploy `frontend/` to Vercel. Set `REACT_APP_API_URL` to the Render API URL.
