import { useQuery } from '@tanstack/react-query';
import { blogApi } from '@/services/api';

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogApi.getBlogs,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
