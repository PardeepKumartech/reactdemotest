import React, { useState, useEffect } from 'react';
import { useCreateAuthor, useUpdateAuthor } from '../hooks/useAuthors';
import type { Author } from '../api/services';

interface AuthorFormProps {
  author?: Author | null;
  onClose: () => void;
}

export const AuthorForm: React.FC<AuthorFormProps> = ({ author, onClose }) => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [errors, setErrors] = useState<{ name?: string }>({});

  const createAuthor = useCreateAuthor();
  const updateAuthor = useUpdateAuthor();

  useEffect(() => {
    if (author) {
      setName(author.name);
      setBio(author.bio || '');
    }
  }, [author]);

  const validateForm = () => {
    const newErrors: { name?: string } = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const authorData = { name: name.trim(), bio: bio.trim() || undefined };

    if (author) {
      updateAuthor.mutate(
        { id: author.id, data: authorData },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    } else {
      createAuthor.mutate(authorData, {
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
          {author ? 'Edit Author' : 'Add Author'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full p-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Author name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows={3}
              placeholder="Author biography (optional)"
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
              disabled={createAuthor.isPending || updateAuthor.isPending}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {author ? 'Update' : 'Create'} Author
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};