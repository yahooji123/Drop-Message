# Drop — Real-Time Message Sharing App

A full-stack message-sharing application built with React, Vite, Node.js, Express, and MongoDB.

## Features

- Post short messages from the main screen.
- Persist messages in MongoDB.
- Automatically refresh the feed every 3 seconds.
- Delete messages from the feed.
- Newest messages appear first.
- Responsive layout for desktop, tablet, and mobile.
- Input validation, loading indicators, and useful error messages.
- Environment-based configuration; no credentials are committed.

## Project structure

```text
drop-app/
├── backend/
│   ├── config/db.js
│   ├── controllers/messageController.js
│   ├── middleware/errorHandler.js
│   ├── models/Message.js
│   ├── routes/messageRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/drop-icon.svg
│   ├── src/
│   │   ├── components/MessageList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
└── README.md
```

## Requirements

- Node.js 18 or newer
- npm
- MongoDB local installation or a MongoDB Atlas connection string

## 1. Configure the backend

Open a terminal:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and update the MongoDB connection string:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/drop
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string. Keep `.env` private and never commit it.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/messages` | Get the latest messages |
| POST | `/api/messages` | Create a message |
| DELETE | `/api/messages/:id` | Delete a message by ID |
| GET | `/api/health` | Check API and database status |

### Create message body

```json
{
  "text": "Hello from Drop!"
}
```

Messages are trimmed and limited to 500 characters. The API returns the newest messages first.

## Notes

- Start MongoDB before starting the backend if you use a local database.
- The frontend polls the API every 3 seconds. This is simple near-real-time refreshing, not a WebSocket connection.
- The app intentionally has no authentication, matching the simple public message-board concept in the reference.
- For a public deployment, configure `CLIENT_URL`, `VITE_API_URL`, and `MONGO_URI` with your production values. Use HTTPS and add rate limiting / moderation before opening the app to the public.

## Deploy to Vercel

Deploy this repository as two Vercel projects that share the same GitHub repository. The frontend is a Vite static site, and the backend is an Express function.

### 1. Deploy the backend

1. Import the repository into Vercel and set **Root Directory** to `backend`.
2. Leave the framework and build settings on **Auto-detect**. Vercel detects the exported Express app in `app.js`.
3. Add these environment variables to the backend project:

   | Name | Value |
   |---|---|
   | `MONGO_URI` | Your MongoDB Atlas connection string |
   | `CLIENT_URL` | The exact frontend origin, for example `https://drop-message.vercel.app` |

   For multiple frontend origins, separate them with commas. Add preview origins to the Preview environment as needed. Keep the MongoDB connection string private.
4. Deploy the backend and copy its Vercel URL. The API base URL is that URL followed by `/api`, and its health check is `/api/health`.

### 2. Deploy the frontend

1. Import the same repository again as a new Vercel project and set **Root Directory** to `frontend`.
2. Keep the Vite build defaults: build command `npm run build`, output directory `dist`.
3. Add this environment variable to the frontend project:

   | Name | Value |
   |---|---|
   | `VITE_API_URL` | The backend URL followed by `/api`, for example `https://drop-message-api.vercel.app/api` |

4. Deploy the frontend. If its production domain differs from the value in backend `CLIENT_URL`, update that variable and redeploy the backend.

Set environment variables for the Vercel environments where they are needed (Production, Preview, and Development). Vite embeds `VITE_API_URL` during the build, so redeploy the frontend after changing it. Configure MongoDB Atlas Network Access to permit connections from the backend deployment using an access policy appropriate for your Vercel plan.
