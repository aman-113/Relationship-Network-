# Relationship Hobby Network - Backend

Node.js + Express + Sequelize backend for the Relationship Hobby Network application.

## Prerequisites

- Node.js (v16 or higher)
- MySQL database
- npm or yarn

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the `Backend` directory:
   ```env
   DB_URL=mysql://username:password@localhost:3306/database_name
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   ```
   
   Replace `username`, `password`, and `database_name` with your MySQL credentials.

3. **Start the server**:
   ```bash
   npm start
   ```
   
   Or for development:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/users` - Fetch all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/:id/link` - Create friendship between users
- `DELETE /api/users/:id/unlink` - Remove friendship
- `GET /api/graph` - Return all users + relationships (graph view)

## Database

The application uses Sequelize ORM with MySQL. The database schema will be automatically created/updated when you start the server (using `alter: true`).

## CORS

CORS is enabled to allow requests from the frontend (default: `http://localhost:5173`).

