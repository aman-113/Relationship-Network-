# Quick Setup Guide

## 1. Install Dependencies
```bash
cd Frontend
npm install
```

## 2. Create Environment File
Create a `.env` file in the `Frontend` directory with the following content:
```
VITE_API_URL=http://localhost:5000/api
```

**Note:** Adjust the URL if your backend runs on a different port.

## 3. Start Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port shown in terminal).

## 4. Ensure Backend is Running
Make sure your backend server is running on `http://localhost:5000` (or the port specified in `.env`).

## 5. Access the Application
Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Features Available

- **Home Page**: View all users, edit, delete, or manage friends
- **Add User**: Create new users or edit existing ones
- **Graph View**: Visualize the network of user relationships
- **Friend Management**: Link and unlink friendships between users

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend has CORS enabled for the frontend origin (`http://localhost:5173`).

### API Connection Issues
- Verify the backend server is running
- Check that `VITE_API_URL` in `.env` matches your backend URL
- Ensure the backend API endpoints are accessible

### Build Issues
If you encounter build errors, try:
```bash
rm -rf node_modules package-lock.json
npm install
```

