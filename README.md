# MERN Task Management System

This project is split into two folders:

- `client`: React frontend built with Vite
- `server`: Express and MongoDB backend API

## Features

- Create tasks
- View all tasks
- Update task title, description, status, and due date
- Delete tasks
- Frontend connected to backend API
- MongoDB Atlas connection via environment variable

## Project Structure

```text
task_management/
  client/
  server/
```

## Setup

### 1. Server

```bash
cd server
npm install
```

Create a `.env` file in `server` using `.env.example`:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 2. Client

```bash
cd client
npm install
```

Create a `.env` file in `client` using `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## API Endpoints

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Notes

- Replace `your_mongodb_atlas_uri` with your MongoDB Atlas connection string.
- Start the server before using the frontend.
