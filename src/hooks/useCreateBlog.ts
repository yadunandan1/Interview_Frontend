import { useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi, CreateBlogInput } from '@/services/api';

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogApi.createBlog(blog),
    onSuccess: () => {
      // Invalidate and refetch blogs list
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};
