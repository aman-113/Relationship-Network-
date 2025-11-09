# Relationship Hobby Network - Frontend

A modern React frontend for the Relationship Hobby Network application built with Vite, Tailwind CSS, and React Router.

## Features

- **User Management**: Create, view, edit, and delete users
- **Friend Management**: Link and unlink friendships between users
- **Graph Visualization**: Interactive network graph showing user relationships
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Real-time Updates**: Toast notifications for all actions

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on `http://localhost:5000`

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the `Frontend` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   Adjust the URL if your backend runs on a different port.

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the port shown in the terminal)

## Project Structure

```
Frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── UserCard.jsx        # User card component
│   │   ├── UserForm.jsx        # Create/Edit user form
│   │   └── FriendManagement.jsx # Friend management modal
│   ├── pages/
│   │   ├── Home.jsx            # Users list page
│   │   ├── AddUser.jsx         # Add/Edit user page
│   │   └── GraphView.jsx       # Network graph visualization
│   ├── services/
│   │   └── api.js              # API service layer
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles with Tailwind
├── .env                        # Environment variables (create this)
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **react-hot-toast** - Toast notifications
- **react-force-graph-2d** - Network graph visualization

## API Integration

The frontend communicates with the backend REST API:

- `GET /api/users` - Fetch all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/:id/link` - Link friendship
- `DELETE /api/users/:id/unlink` - Unlink friendship
- `GET /api/graph` - Get graph data

## Features in Detail

### Home Page
- Displays all users in a responsive grid
- Each card shows username, age, hobbies, and popularity score
- Actions: Edit, Delete, View Friends

### User Form
- Create new users or edit existing ones
- Form validation for required fields
- Hobbies input as comma-separated values

### Friend Management
- Modal-based interface for managing friendships
- View current friends
- Add new friends from available users
- Remove existing friendships
- Prevents duplicate and circular links

### Graph View
- Interactive force-directed graph
- Nodes represent users (sized by popularity)
- Edges represent friendships
- Click nodes to see user details
- Refresh button to update graph data

## Troubleshooting

1. **API Connection Issues**: Ensure the backend server is running and the `VITE_API_URL` in `.env` is correct.

2. **CORS Errors**: Make sure your backend has CORS enabled for the frontend origin.

3. **Build Errors**: Clear `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## License

MIT
