
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateAuthorData } from '../api/services';
import { authorAPI } from '../api/services';

export const useUpdateAuthor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateAuthorData }) => 
      authorAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authors'] });
    },
  });
};