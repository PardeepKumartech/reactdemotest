import { useQuery } from '@tanstack/react-query';
import { bookAPI } from '../api/services';
export { useCreateBook } from './useCreateBook';
export { useUpdateBook } from './useUpdateBook';
export { useDeleteBook } from './useDeleteBook';
export const useBooks = () => {
  return useQuery({ 
    queryKey: ['books'], 
    queryFn: bookAPI.getAll 
  });
};

export const useBook = (id: number) => {
  return useQuery({
    queryKey: ['book', id],
    queryFn: () => bookAPI.getOne(id),
    enabled: !!id,
  });
};