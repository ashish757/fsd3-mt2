# Campus Event Registration System

frontend
https://fsd3-mt2-1-le5c.onrender.com

backend
https://fsd3-mt2-ribt.onrender.com/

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

The [Render Blueprint](./render.yaml) creates the backend web service and frontend static site together, rewrites frontend routes to support client-side navigation, and wires the frontend to the backend URL. You only need to provide the database connection string.

1. Push this repository, including `render.yaml`, to GitHub.
2. Create a MongoDB database (for example, on MongoDB Atlas) and make sure its network access rules allow connections from Render. Keep the connection string private.
3. In Render, choose **New → Blueprint**, connect this repository, and deploy the Blueprint.
4. When prompted, enter `MONGO_URI` using the MongoDB connection string for the `CampusEventDB` database. Do not commit this value to the repository.
5. After deployment, open the frontend URL shown in Render. The backend health check is available at `<backend-url>/api/health`.

The Blueprint uses Render's free web-service plan. Free web services can take a little while to wake after inactivity.