# TaskFlow — MERN Stack Task Management Dashboard

A simple, clean, well-documented full-stack **TaskFlow** application built with:

- **Frontend:** HTML, CSS, React (Vite), Bootstrap 5, JavaScript (**no Redux, no Context API** — only `useState`, `useEffect`, and props)
- **Backend:** Node.js, Express, MongoDB (Mongoose) using a simple **MVC** structure (`routes/`, `controllers/`, `middleware/`, `models/`, `app.js`) with `.env` and `process.env`

---

## Project Structure

```text
todo/
├── backend/
│   ├── controllers/
│   │   └── taskController.js   # API business logic (CRUD + status toggle)
│   ├── middleware/
│   │   ├── errorMiddleware.js  # 404 & global error handler
│   │   └── loggerMiddleware.js # Simple request logger
│   ├── models/
│   │   └── taskModel.js        # Mongoose Task schema & validation
│   ├── routes/
│   │   └── taskRoutes.js       # /api/tasks routes
│   ├── .env                    # Environment variables (PORT, MONGO_URI, CLIENT_URL)
│   ├── .env.example            # Template for environment variables
│   ├── app.js                  # Express app entry point & MongoDB connection
│   ├── package.json
│   ├── seed.js                 # Seeds MongoDB from taskflow-data.json
│   └── taskflow-data.json      # 12 sample tasks
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js      # Isolated fetch() API layer
│   │   ├── components/
│   │   │   ├── Pagination.jsx  # Reusable pagination (5 items/page)
│   │   │   ├── Sidebar.jsx     # Fixed blue sidebar (#1E3A8A)
│   │   │   ├── TaskModal.jsx   # Shared Add / Edit task modal form
│   │   │   └── Topbar.jsx      # Top bar with search input & user name
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx # /dashboard (stats, filters, table, toggle)
│   │   │   ├── TasksPage.jsx     # /tasks (tabs, filters, cards, progress, menu)
│   │   │   └── ProfilePage.jsx   # /profile (placeholder page)
│   │   ├── styles/
│   │   │   └── app.css         # Custom styles matching the UI Style Guide
│   │   ├── utils/
│   │   │   └── formatters.js   # Date formatting & pill class helpers
│   │   ├── App.jsx             # Layout & React Router routes
│   │   └── main.jsx            # Entry point (imports Bootstrap CSS)
│   ├── .env                    # VITE_API_URL
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Backend Setup & Run Steps

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Verify your `backend/.env` file (created automatically; update `MONGO_URI` if using MongoDB Atlas):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/taskflow
   CLIENT_URL=http://localhost:5173
   ```

4. Make sure MongoDB is running, then seed the database from `taskflow-data.json`:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```
   (Or `npm start` to run without nodemon.)

   The API will run at `http://localhost:5000`.

---

## Frontend Setup & Run Steps

1. Open a **second** terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Verify your `frontend/.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the React development server:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173` in your browser.

---

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/tasks` | List all tasks (supports `?priority=`, `?status=`, `?detailedStatus=`, `?search=`) |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Full update of a task |
| `PATCH` | `/api/tasks/:id/status` | Quick status toggle (`Pending` / `Done`) — also supported on `PATCH /api/tasks/:id` |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## Mongoose Task Schema

| Field | Type | Notes |
| --- | --- | --- |
| `name` | String | Required |
| `description` | String | Short one-liner shown on Tasks screen |
| `priority` | String (enum) | `High` \| `Medium` \| `Low` |
| `detailedStatus` | String (enum) | `To Do` \| `In Progress` \| `Review` \| `Done` |
| `simpleStatus` | String (enum) | `Pending` \| `Done` |
| `dueDate` | Date | Required (ISO date) |
| `progress` | Number | `0`–`100` |

---

## Notes on Simplicity

- **No Redux, no Context API:** Every page manages its own state with plain React `useState` and `useEffect`, passing data to components via props.
- **Environment variables:** The backend reads `PORT`, `MONGO_URI`, `CLIENT_URL`, and `NODE_ENV` from `process.env` via `dotenv`.
- **Styling:** Uses Bootstrap 5 utility classes and grid combined with `src/styles/app.css` implementing the exact palette and spacing from the UI Style Guide.
