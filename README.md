# Campus Event Registration System

A full-stack application for managing campus events and registering students. The React frontend communicates with an Express API backed by MongoDB.

## Project structure

```text
backend/
  config/db.js
  controllers/
  models/
  routes/
  server.js
  .env.example
  package.json
frontend/
  src/
    components/
    pages/
    services/
    App.jsx
    main.jsx
    index.css
  .env.example
  package.json
  vite.config.js
```

## Local setup

Requirements: Node.js and access to a MongoDB database.

### Backend

1. In a terminal, open the backend directory:

   ```sh
   cd backend
   npm install
   ```

2. Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB connection string. The application uses the `CampusEventDB` database. `PORT` defaults to `5000`.
3. Start the API:

   ```sh
   npm run dev
   ```

The API health check is available at `http://localhost:5000/api/health`.

### Frontend

1. In another terminal, open the frontend directory:

   ```sh
   cd frontend
   npm install
   ```

2. Copy `.env.example` to `.env`. Set `VITE_API_URL` to the backend API base URL; locally, use `http://localhost:5000/api`.
3. Start the Vite development server:

   ```sh
   npm run dev
   ```

## Environment variables

| Application | Variable | Purpose |
| --- | --- | --- |
| Backend | `PORT` | HTTP port (defaults to `5000`) |
| Backend | `MONGO_URI` | MongoDB connection string |
| Frontend | `VITE_API_URL` | Base URL for the backend API, including `/api` |

Keep actual `.env` files and credentials out of version control. The committed `.env.example` files contain placeholders only.

## Render deployment

Deploy the backend and frontend as separate Render services.

### Backend Web Service

1. Create a **Web Service** connected to this repository.
2. Set the **Root Directory** to `backend`.
3. Set the **Build Command** to `npm install`.
4. Set the **Start Command** to `npm start`.
5. Add `MONGO_URI` as an environment variable, using a MongoDB connection string whose database is `CampusEventDB`. Render supplies `PORT` to the service; the backend also defaults to `5000` for local use.
6. Deploy and verify the service's `/api/health` endpoint.

### Frontend Static Site

1. Create a **Static Site** connected to this repository.
2. Set the **Root Directory** to `frontend`.
3. Set the **Build Command** to `npm install && npm run build`.
4. Set the **Publish Directory** to `dist`.
5. Add `VITE_API_URL` as a build environment variable. Set it to the deployed backend URL followed by `/api`, for example `https://your-backend.onrender.com/api`.
6. Deploy the site. If you change the API URL, trigger a new frontend deployment so Vite includes the updated value in the build.