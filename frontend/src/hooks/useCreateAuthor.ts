import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateAuthorData } from '../api/services';
import { authorAPI } from '../api/services';

export const useCreateAuthor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateAuthorData) => authorAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authors'] });
    },
  });
};