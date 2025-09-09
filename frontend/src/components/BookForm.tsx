import React, { useState, useEffect } from 'react';
import { useUpdateBook } from '../hooks/useUpdateBook'; // Import from individual file
import { useCreateBook } from '../hooks/useCreateBook';

import { useAuthors } from '../hooks/useAuthors';
import type { Book } from '../api/services';


interface BookFormProps {
  book?: Book | null;
  onClose: () => void;
}

export const BookForm: React.FC<BookFormProps> = ({ book, onClose }) => {
  const [title, setTitle] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [description, setDescription] = useState('');
  const [publishedYear, setPublishedYear] = useState('');
  const [errors, setErrors] = useState<{ title?: string; authorId?: string }>({});

  const { data: authors } = useAuthors();
  const createBook = useCreateBook();
  const updateBook = useUpdateBook();

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthorId(book.author_id.toString());
      setDescription(book.description || '');
      setPublishedYear(book.published_year?.toString() || '');
    }
  }, [book]);

  const validateForm = () => {
    const newErrors: { title?: string; authorId?: string } = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!authorId) newErrors.authorId = 'Author is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const bookData = {
      title: title.trim(),
      author_id: parseInt(authorId),
      description: description.trim() || undefined,
      published_year: publishedYear ? parseInt(publishedYear) : undefined,
    };

    if (book) {
      updateBook.mutate(
        { id: book.id, data: bookData },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    } else {
      createBook.mutate(bookData, {
        onSuccess: () => {
          onClose();
        },
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">
          {book ? 'Edit Book' : 'Add Book'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={`w-full p-2 border rounded ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Book title"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Author *</label>
            <select
              value={authorId}
              onChange={(e) => setAuthorId(e.target.value)}
              className={`w-full p-2 border rounded ${errors.authorId ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="">Select an author</option>
              {authors?.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
            {errors.authorId && <p className="text-red-500 text-sm mt-1">{errors.authorId}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Published Year</label>
            <input
              type="number"
              value={publishedYear}
              onChange={(e) => setPublishedYear(e.target.value)}
              min="1000"
              max={new Date().getFullYear()}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Year published (optional)"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={3}
              placeholder="Book description (optional)"
            />
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createBook.isPending || updateBook.isPending}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {book ? 'Update' : 'Create'} Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};