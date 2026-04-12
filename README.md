
# MERN To-Do App

A full-stack to-do application built with MongoDB, Express, React, and Node.js.

## Features

- Create, read, update, and delete tasks
- Mark tasks as complete/incomplete
- Persistent data storage with MongoDB
- Clean and responsive UI

## Tech Stack

- **Frontend**: React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## Installation

```bash
# Clone repository
git clone https://github.com/khush-01/ToDo-App
cd ToDo-App

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

## Usage

```bash
# Start backend server (from server directory)
npm run dev

# Start frontend dev server (from client directory)
npm run dev
```

Backend runs on `http://localhost:3000`  
Frontend runs on `http://localhost:5173`

## Project Structure

```
ToDo-App/
├── backend/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    ├── src/
    └── public/
```

## API Endpoints

- `GET /api/tasks/fetchall` - Fetch all tasks
- `POST /api/tasks/createnew` - Create new task
- `PUT /api/tasks/updatetask/:id` - Update task
- `DELETE /api/tasks/deletetask/:id` - Delete task
