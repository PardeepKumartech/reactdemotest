import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateBookData } from '../api/services';
import { bookAPI } from '../api/services';

export const useUpdateBook = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateBookData }) => 
      bookAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};