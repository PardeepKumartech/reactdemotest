import React from 'react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-6">Welcome to Book Club</h1>
        <p className="text-xl text-gray-600 mb-8">
          Manage your library of authors and books with ease
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/authors"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg"
          >
            View Authors
          </Link>
          <Link
            to="/books"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg"
          >
            View Books
          </Link>
        </div>
      </div>
    </div>
  );
};