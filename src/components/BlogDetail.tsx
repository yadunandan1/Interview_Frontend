import type { Blog } from '@/services/api';
import { Loader2, Share2, Clock, Calendar, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from './ui/table';

interface BlogDetailProps {
  blog?: Blog;
  isLoading?: boolean;
  onBack?: () => void;
}

/**
 * BlogDetail Component (Right Panel)
 * 
 * Displays the full blog content.
 * Updates when a blog is selected from the sidebar.
 * NEVER appears below the sidebar cards.
 */
export const BlogDetail = ({ blog, isLoading, onBack }: BlogDetailProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600 mx-auto mb-3" />
          <p className="text-sm text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
        <div className="text-7xl mb-4">📖</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Select an Article</h3>
        <p className="text-gray-600 max-w-sm">
          Choose an article from the sidebar to read the full content
        </p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const readTime = Math.ceil(blog.body.split(' ').length / 200);

  return (
    <article className="bg-white">
      {/* Mobile Back Button */}
      {onBack && (
        <div className="lg:hidden sticky top-0 bg-white border-b border-gray-200 px-4 py-3 z-10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to list
          </button>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Cover Image */}
        <div className="w-full h-96 rounded-xl overflow-hidden bg-gray-100 mb-6">
          <img 
            src={blog.coverImage} 
            alt={blog.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg';
            }}
          />
        </div>

        {/* Meta Info Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-xs font-bold rounded-full bg-blue-600 text-white uppercase">
              {blog.category[0]}
            </span>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>{readTime} min read</span>
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
          {blog.title}
        </h1>

        {/* Metadata Table */}
        <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden bg-white">
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-semibold text-gray-700 w-32">CATEGORY</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                    {blog.category[0]}
                  </Badge>
                </TableCell>
                <TableCell className="font-semibold text-gray-700 w-32">READ TIME</TableCell>
                <TableCell>{readTime} Mins</TableCell>
                <TableCell className="font-semibold text-gray-700 w-32">DATE</TableCell>
                <TableCell>{formatDate(blog.date)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Author & Date */}
        <div className="flex items-center gap-6 pb-6 mb-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              {blog.author.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{blog.author}</p>
              <p className="text-sm text-gray-600">Senior Financial Analyst</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(blog.date)}</span>
          </div>
        </div>

        {/* Description */}
        <div className="text-lg text-gray-700 leading-relaxed mb-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-600">
          {blog.description}
        </div>

        {/* Body Content */}
        <div className="prose prose-lg max-w-none">
          {blog.body.split('\n\n').map((paragraph, index) => {
            // Heading detection
            if (paragraph.length < 80 && !paragraph.endsWith('.') && !paragraph.includes(':')) {
              return (
                <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  {paragraph}
                </h2>
              );
            }
            
            // Bullet points
            if (paragraph.includes('•') || paragraph.includes('- ')) {
              const items = paragraph.split(/[•\-]\s+/).filter(item => item.trim());
              return (
                <ul key={index} className="space-y-2 my-6 list-disc list-inside text-gray-700">
                  {items.map((item, i) => (
                    <li key={i} className="text-base leading-7">{item.trim()}</li>
                  ))}
                </ul>
              );
            }

            // Quotes
            if (paragraph.includes('"')) {
              return (
                <blockquote key={index} className="border-l-4 border-gray-300 pl-6 py-4 my-6 bg-gray-50 rounded-r italic text-gray-700">
                  <p className="text-base leading-7">{paragraph}</p>
                </blockquote>
              );
            }

            // Regular paragraph
            return (
              <p key={index} className="text-base leading-7 text-gray-700 mb-4">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        {blog.category.length > 1 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Topics</h3>
            <div className="flex flex-wrap gap-2">
              {blog.category.map((cat, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
