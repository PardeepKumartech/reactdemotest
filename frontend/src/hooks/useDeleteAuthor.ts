import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authorAPI } from '../api/services';

export const useDeleteAuthor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: number) => authorAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authors'] });
    },
  });
};