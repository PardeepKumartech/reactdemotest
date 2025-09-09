import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateBookData } from '../api/services';
import { bookAPI } from '../api/services';

export const useCreateBook = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateBookData) => bookAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};