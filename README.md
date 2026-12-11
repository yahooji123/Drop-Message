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
