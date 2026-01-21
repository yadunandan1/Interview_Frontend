import { useState, useEffect } from 'react';
import { BlogList } from '@/components/BlogList';
import { BlogDetail } from '@/components/BlogDetail';
import { useBlogs } from '@/hooks/useBlogs';
import { useBlog } from '@/hooks/useBlog';
import { Layout } from '@/components/layout/Layout';

export const Home = () => {
  const [selectedBlogId, setSelectedBlogId] = useState<string | undefined>();
  
  const { data: blogs = [], isLoading: blogsLoading, error: blogsError } = useBlogs();
  const { data: selectedBlog, isLoading: blogLoading } = useBlog(selectedBlogId);

  // Auto-select first blog when blogs load
  useEffect(() => {
    if (blogs.length > 0 && !selectedBlogId) {
      setSelectedBlogId(blogs[0].id);
    }
  }, [blogs, selectedBlogId]);

  const handleBlogClick = (id: string) => {
    setSelectedBlogId(id);
  };

  if (blogsError) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-[calc(100vh-300px)]">
          <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-red-600 mb-2">Unable to Load Blogs</h2>
            <p className="text-gray-600 mb-4">Please make sure the JSON server is running on port 3001</p>
            <code className="text-xs bg-gray-100 p-2 rounded block">npm run server</code>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="bg-white py-16 text-center border-b">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900">
            CA Monk Blog
          </h1>
          <p className="text-lg text-gray-600">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>
        </div>
      </section>

      {/* MAIN CONTENT - FIXED WIDTH TWO-PANEL LAYOUT */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-[1600px] mx-auto px-6">
          {/* Center the fixed-width panels */}
          <div className="flex justify-center gap-6">
            
            {/* LEFT PANEL - FIXED 300px WIDTH */}
            <aside className="w-[350px] flex-shrink-0">
              <div className="sticky top-24">
                <h2 className="text-xs font-bold mb-4 text-gray-500 uppercase tracking-wider">
                  Latest Articles
                </h2>
                
                {/* Scrollable blog list */}
                <div className="max-h-[calc(100vh-200px)] overflow-y-auto space-y-3 custom-scrollbar">
                  <BlogList
                    blogs={blogs}
                    onBlogClick={handleBlogClick}
                    selectedBlogId={selectedBlogId}
                    isLoading={blogsLoading}
                  />
                </div>
              </div>
            </aside>

            {/* RIGHT PANEL - FIXED 700px WIDTH */}
            <main className="w-[1165px] flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
                  <BlogDetail blog={selectedBlog} isLoading={blogLoading} />
                </div>
              </div>
            </main>
            
          </div>
        </div>
      </div>
    </Layout>
  );
};
