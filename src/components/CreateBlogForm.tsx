import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, X } from 'lucide-react';
import type { CreateBlogInput } from '@/services/api';

interface CreateBlogFormProps {
  onSubmit: (data: CreateBlogInput) => void;
  isSubmitting?: boolean;
}

export const CreateBlogForm = ({ onSubmit, isSubmitting }: CreateBlogFormProps) => {
  const [formData, setFormData] = useState<CreateBlogInput>({
    title: '',
    body: '',
    author: '',
    category: [],
    description: '',
    coverImage: '',
  });
  const [categoryInput, setCategoryInput] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCategory = () => {
    if (categoryInput.trim() && !formData.category.includes(categoryInput.trim().toUpperCase())) {
      setFormData(prev => ({
        ...prev,
        category: [...prev.category, categoryInput.trim().toUpperCase()]
      }));
      setCategoryInput('');
    }
  };

  const handleRemoveCategory = (categoryToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      category: prev.category.filter(cat => cat !== categoryToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submitData = {
      ...formData,
      date: new Date().toISOString(),
    };
    onSubmit(submitData);
  };

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardHeader className="border-b bg-muted/30">
        <CardTitle className="text-2xl">Create New Blog Post</CardTitle>
        <p className="text-sm text-muted-foreground mt-2">Share your thoughts with the world</p>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter an engaging title"
              required
              disabled={isSubmitting}
              className="text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="author">Author *</Label>
            <Input
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Your name"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image URL</Label>
            <Input
              id="coverImage"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              disabled={isSubmitting}
              type="url"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Categories</Label>
            <div className="flex gap-2">
              <Input
                id="category"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                placeholder="Add a category (e.g., TECH, FINANCE)"
                disabled={isSubmitting}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCategory();
                  }
                }}
              />
              <Button 
                type="button" 
                onClick={handleAddCategory}
                disabled={isSubmitting || !categoryInput.trim()}
                variant="outline"
              >
                Add
              </Button>
            </div>
            {formData.category.length > 0 && (
              <div className="flex gap-2 flex-wrap mt-2">
                {formData.category.map((cat, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 text-sm font-semibold rounded-full bg-primary text-primary-foreground flex items-center gap-2"
                  >
                    {cat}
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(cat)}
                      disabled={isSubmitting}
                      className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="A brief summary of your blog post"
              rows={3}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="body">Content *</Label>
            <Textarea
              id="body"
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder="Write your blog content here..."
              rows={15}
              required
              disabled={isSubmitting}
              className="font-mono text-sm"
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Post...
              </>
            ) : (
              'Publish Blog Post'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
