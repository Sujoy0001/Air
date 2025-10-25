import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPaperPlane, 
  FaBars, 
  FaTimes, 
  FaHome, 
  FaInfoCircle, 
  FaTags, 
  FaSignInAlt,
  FaUserPlus
} from 'react-icons/fa';

const navLinks = [
  { text: 'Home', path: '/', icon: <FaHome /> },
  { text: 'About', path: '/', icon: <FaInfoCircle /> },
  { text: 'Offer', path: '/', icon: <FaTags /> },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="p-0 sticky top-0 z-50 bg-white/50 backdrop-blur-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <FaPaperPlane className="h-8 w-8 text-orange-500" />
          <span className="text-3xl font-bold text-blue-900">
            AirLink
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link key={link.text} to={link.path} className="flex text-md font-semibold items-center space-x-2 text-gray-600 hover:text-blue-900 transition-colors duration-300">
              {link.icon}
              <span>{link.text}</span>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Link to="/index/login" className="flex items-center space-x-2 py-2 px-4 text-gray-700 border-gray-700 border-2 rounded-3xl font-medium hover:text-blue-600 hover:border-blue-600 transition-colors duration-300">
            <FaSignInAlt />
            <span>Login</span>
          </Link>
          <Link to="/index/register" className="flex items-center space-x-2 py-2 px-4 bg-blue-500 border-blue-500 border-2 text-white font-medium rounded-3xl hover:bg-blue-900 hover:border-blue-900 transition-colors duration-300">
            <FaUserPlus />
            <span>Register</span>
          </Link>
        </div>
        
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 focus:outline-none text-2xl">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* {isMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-white border-t">
          {navLinks.map((link) => (
             <Link key={link.text} to={link.path} onClick={handleLinkClick} className="flex items-center space-x-3 px-2 py-2 text-gray-600 hover:bg-gray-100 rounded">
                {link.icon}
                <span>{link.text}</span>
             </Link>
          ))}
          <hr className="my-2"/>
           <Link to="/login" onClick={handleLinkClick} className="flex items-center space-x-3 px-2 py-2 text-gray-600 hover:bg-gray-100 rounded">
              <FaSignInAlt />
              <span>Login</span>
           </Link>
           <Link to="/register" onClick={handleLinkClick} className="flex items-center justify-center space-x-3 w-full mt-2 py-2 px-4 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600">
            <FaUserPlus />
            <span>Register</span>
          </Link>
        </div>
      )} */}
    </header>
  );
};

export default Header;