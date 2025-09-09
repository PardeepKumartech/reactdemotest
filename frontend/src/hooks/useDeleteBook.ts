import { useMutation, useQueryClient } from '@tanstack/react-query';
import { bookAPI } from '../api/services';

export const useDeleteBook = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number) => bookAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};