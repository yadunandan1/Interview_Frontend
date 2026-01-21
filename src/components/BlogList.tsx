import type { Blog } from '@/services/api';
import { BlogCard } from './BlogCard';
import { Loader2 } from 'lucide-react';

interface BlogListProps {
  blogs: Blog[];
  onBlogClick: (id: string) => void;
  selectedBlogId?: string;
  isLoading?: boolean;
}

export const BlogList = ({ blogs, onBlogClick, selectedBlogId, isLoading }: BlogListProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Loading articles...</p>
        </div>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-4xl mb-2">📝</div>
        <p className="text-sm text-muted-foreground">No articles found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onClick={onBlogClick}
          isSelected={selectedBlogId === blog.id}
        />
      ))}
    </div>
  );
};
