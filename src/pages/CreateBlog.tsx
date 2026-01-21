import { useNavigate } from 'react-router-dom';
import { CreateBlogForm } from '@/components/CreateBlogForm';
import { useCreateBlog } from '@/hooks/useCreateBlog';
import { Layout } from '@/components/layout/Layout';
import { CheckCircle, BookOpen } from 'lucide-react';
import type { CreateBlogInput } from '@/services/api';

export const CreateBlog = () => {
  const navigate = useNavigate();
  const { mutate: createBlog, isPending, isSuccess } = useCreateBlog();

  const handleSubmit = (data: CreateBlogInput) => {
    createBlog(data, {
      onSuccess: () => {
        setTimeout(() => {
          navigate('/');
        }, 2000);
      },
    });
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-lg bg-indigo-600 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Create New Blog Post</h1>
                <p className="text-sm text-gray-600">Share your knowledge with the community</p>
              </div>
            </div>
          </div>

          {/* Content */}
          {isSuccess ? (
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white border rounded-2xl p-12 shadow-sm">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-green-700 mb-3">Success!</h2>
                <p className="text-lg text-gray-600 mb-2">
                  Your blog post has been created successfully.
                </p>
                <p className="text-sm text-gray-500">
                  Redirecting to home page...
                </p>
              </div>
            </div>
          ) : (
            <CreateBlogForm onSubmit={handleSubmit} isSubmitting={isPending} />
          )}
        </div>
      </div>
    </Layout>
  );
};
