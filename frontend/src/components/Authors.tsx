import React, { useState } from 'react';
import { useAuthors, useDeleteAuthor } from '../hooks/useAuthors';
import { AuthorForm } from './AuthorForm';
import type { Author } from '../api/services';

export const Authors: React.FC = () => {
  const { data: authors, isLoading, error } = useAuthors();
  const deleteAuthorMutation = useDeleteAuthor();
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this author?')) {
      deleteAuthorMutation.mutate(id);
    }
  };

  const handleEdit = (author: Author) => {
    setEditingAuthor(author);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setEditingAuthor(null);
    setShowForm(false);
  };

  if (isLoading) return <div className="text-center py-8">Loading authors...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error loading authors</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Authors</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Author
        </button>
      </div>

      {showForm && (
        <AuthorForm author={editingAuthor} onClose={handleFormClose} />
      )}

      {authors && authors.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No authors found. Add your first author!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {authors?.map((author) => (
            <div key={author.id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-2">{author.name}</h2>
              {author.bio && <p className="text-gray-600 mb-4">{author.bio}</p>}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(author)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(author.id)}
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
