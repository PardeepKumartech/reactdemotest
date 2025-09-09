import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Book Club
        </Link>
        <div className="flex space-x-4">
          <Link
            to="/authors"
            className={`px-3 py-2 rounded hover:bg-gray-700 ${
              location.pathname === '/authors' ? 'bg-gray-700' : ''
            }`}
          >
            Authors
          </Link>
          <Link
            to="/books"
            className={`px-3 py-2 rounded hover:bg-gray-700 ${
              location.pathname === '/books' ? 'bg-gray-700' : ''
            }`}
          >
            Books
          </Link>
        </div>
      </div>
    </nav>
  );
};