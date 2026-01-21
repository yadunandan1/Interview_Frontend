import type { Blog } from '@/services/api';
import { cn } from '@/lib/utils';
import { TrendingUp, Briefcase, Scale, Code, GraduationCap } from 'lucide-react';

interface BlogCardProps {
  blog: Blog;
  onClick: (id: string) => void;
  isSelected?: boolean;
}

const categoryIcons: Record<string, any> = {
  FINANCE: TrendingUp,
  CAREER: Briefcase,
  REGULATIONS: Scale,
  SKILLS: GraduationCap,
  TECHNOLOGY: Code,
  TECH: Code,
  DEVELOPMENT: Code,
};

const categoryColors: Record<string, string> = {
  FINANCE: 'text-blue-600',
  CAREER: 'text-green-600',
  REGULATIONS: 'text-purple-600',
  SKILLS: 'text-orange-600',
  TECHNOLOGY: 'text-pink-600',
  TECH: 'text-pink-600',
  DEVELOPMENT: 'text-indigo-600',
};

export const BlogCard = ({ blog, onClick, isSelected }: BlogCardProps) => {
  const formatDate = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return '1 week ago';
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const Icon = categoryIcons[blog.category[0]] || TrendingUp;
  const colorClass = categoryColors[blog.category[0]] || 'text-gray-600';

  return (
    <div
      className={cn(
        "p-4 rounded-md cursor-pointer transition-all border border-gray-200 bg-white hover:shadow-sm",
        isSelected && "border-l-4 border-l-[#6366F1] shadow-sm"
      )}
      onClick={() => onClick(blog.id)}
    >
      {/* Category and Date */}
      <div className="flex items-center justify-between mb-2.5">
        <div className={cn("flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-wide", colorClass)}>
          <Icon className="h-3.5 w-3.5" />
          <span>{blog.category[0]}</span>
        </div>
        <span className="text-[11px] text-gray-400 font-normal">{formatDate(blog.date)}</span>
      </div>

      {/* Title */}
      <h3 className="font-bold text-[15px] mb-2 leading-snug line-clamp-2 text-gray-900 hover:text-[#6366F1] transition-colors">
        {blog.title}
      </h3>

      {/* Description */}
      <p className="text-[13px] text-gray-600 line-clamp-2 mb-3 leading-relaxed">
        {blog.description}
      </p>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap">
        {blog.id === "1" && (
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-50 text-[#6366F1] font-semibold">
            Featured
          </span>
        )}
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
          {blog.category[1] || 'Article'}
        </span>
      </div>
    </div>
  );
};
