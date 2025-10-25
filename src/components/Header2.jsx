import React from 'react';
import { FaHome, FaPlane, FaTimesCircle, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaPaperPlane, 
} from 'react-icons/fa';

export default function Header2() {
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log('User logged out');
    navigate('/');
  };

  const menuItems = [
    { name: 'Home', icon: <FaHome />, path: '/home' },
    { name: 'Book Flights', icon: <FaPlane />, path: '/home/book-flights' },
    { name: 'Cancel Flights', icon: <FaTimesCircle />, path: '/home/cancel-flights' },
  ];

  return (
    <header className="w-full bg-white shadow-md flex items-center justify-between px-6 py-4 sticky top-0 z-50">
      
    <Link to="/home" className="flex items-center space-x-2">
        <FaPaperPlane className="h-8 w-8 text-orange-500" />
        <span className="text-3xl font-bold text-blue-900">
            AirLink
        </span>
    </Link>

      <nav className="flex items-center space-x-3">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="flex items-center px-2 text-lg gap-2 text-gray-700  hover:text-blue-600 transition-colors duration-300 font-medium"
          >
            {item.icon} {item.name}
          </Link>
        ))}
        <button
          className="flex items-center gap-1 px-4 py-2 rounded-3xl text-blue-800 border-2 border-blue-800 hover:text-white hover:bg-blue-800 cursor-pointer transition-colors duration-300 font-medium"
        >
          <FaUserCircle /> Profile
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 px-4 py-2 rounded-3xl border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer transition-colors duration-300 font-medium"
        >
          <FaSignOutAlt /> Logout
        </button>
      </nav>
    </header>
  );
}
