# Relationship Hobby Network - Backend

Node.js + Express + Sequelize backend for the Relationship Hobby Network application.


## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the `Backend` directory:
   ```env
   DB_URL=mysql://username:password@localhost:3306/database_name
   PORT=4000
   ```
   
   Replace `username`, `password`, and `database_name` with your MySQL credentials.

3. **Start the server**:
   ```bash
   npm start
   ```