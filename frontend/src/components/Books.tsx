import React, { useState } from 'react';
import { useBooks, useDeleteBook } from '../hooks/useBooks';
import { useAuthors } from '../hooks/useAuthors';
import { BookForm } from './BookForm';
import type { Book } from '../api/services';

export const Books: React.FC = () => {
  const { data: books, isLoading, error } = useBooks();
  const { data: authors } = useAuthors();
  const deleteBookMutation = useDeleteBook();
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBookMutation.mutate(id);
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setEditingBook(null);
    setShowForm(false);
  };

  const getAuthorName = (authorId: number) => {
    const author = authors?.find(a => a.id === authorId);
    return author ? author.name : 'Unknown Author';
  };

  if (isLoading) return <div className="text-center py-8">Loading books...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error loading books</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Books</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Book
        </button>
      </div>

      {showForm && (
        <BookForm book={editingBook} onClose={handleFormClose} />
      )}

      {books && books.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No books found. Add your first book!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books?.map((book) => (
            <div key={book.id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-2">{book.title}</h2>
              <p className="text-gray-600 mb-2">By: {book.author ? book.author.name : getAuthorName(book.author_id)}</p>
              {book.published_year && (
                <p className="text-gray-500 mb-2">Published: {book.published_year}</p>
              )}
              {book.description && (
                <p className="text-gray-700 mb-4">{book.description}</p>
              )}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(book)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};