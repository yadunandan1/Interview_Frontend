import { useQuery } from '@tanstack/react-query';
import { blogApi } from '@/services/api';

export const useBlog = (id: string | undefined) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => blogApi.getBlogById(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
