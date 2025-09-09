import { useQuery } from '@tanstack/react-query';
import { authorAPI } from '../api/services';
export { useCreateAuthor } from './useCreateAuthor';
export { useUpdateAuthor } from './useUpdateAuthor';
export { useDeleteAuthor } from './useDeleteAuthor';

export const useAuthors = () => {
  return useQuery({ 
    queryKey: ['authors'], 
    queryFn: authorAPI.getAll 
  });
};

export const useAuthor = (id: number) => {
  return useQuery({
    queryKey: ['author', id],
    queryFn: () => authorAPI.getOne(id),
    enabled: !!id,
  });
};