import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-xl font-bold">
              Relationship Network
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive('/') 
                  ? 'bg-blue-700 font-semibold' 
                  : 'hover:bg-blue-700'
              }`}
            >
              Home
            </Link>
            <Link
              to="/add-user"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive('/add-user') 
                  ? 'bg-blue-700 font-semibold' 
                  : 'hover:bg-blue-700'
              }`}
            >
              Add User
            </Link>
            <Link
              to="/graph"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive('/graph') 
                  ? 'bg-blue-700 font-semibold' 
                  : 'hover:bg-blue-700'
              }`}
            >
              Graph View
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

