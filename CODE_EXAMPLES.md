# Code Examples & Explanations

This document explains key code patterns used in the blog application.

## 1. TanStack Query Data Fetching

### Fetching All Blogs
```typescript
// hooks/useBlogs.ts
import { useQuery } from '@tanstack/react-query';
import { blogApi } from '@/services/api';

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],           // Unique identifier for this query
    queryFn: blogApi.getBlogs,     // Function that fetches data
    staleTime: 5 * 60 * 1000,      // Data is fresh for 5 minutes
  });
};

// Usage in component
const { data: blogs, isLoading, error } = useBlogs();
```

**Why this is better than useState + useEffect:**
- Automatic caching - no redundant API calls
- Loading and error states built-in
- Automatic refetching when data is stale
- No manual cleanup needed

### Fetching Single Blog
```typescript
// hooks/useBlog.ts
export const useBlog = (id: string | undefined) => {
  return useQuery({
    queryKey: ['blog', id],        // Cache key includes the ID
    queryFn: () => blogApi.getBlogById(id!),
    enabled: !!id,                 // Only fetch if ID exists
    staleTime: 5 * 60 * 1000,
  });
};
```

**Key feature:** `enabled: !!id` prevents the query from running when no blog is selected.

### Creating a Blog (Mutation)
```typescript
// hooks/useCreateBlog.ts
export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogApi.createBlog(blog),
    onSuccess: () => {
      // Invalidate blogs list to trigger refetch
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};

// Usage
const { mutate, isPending } = useCreateBlog();

const handleSubmit = (data) => {
  mutate(data, {
    onSuccess: () => {
      navigate('/');
    },
  });
};
```

**Benefits:**
- Automatic loading states (`isPending`)
- Cache invalidation ensures UI stays in sync
- Error handling built-in

## 2. shadcn/ui Component Pattern

### Button Component
```typescript
// components/ui/button.tsx
const buttonVariants = cva(
  "base-classes-here",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border border-input",
        ghost: "hover:bg-accent",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
      },
    },
  }
);

export const Button = ({ variant, size, className, ...props }) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
};

// Usage
<Button variant="outline" size="lg">Click Me</Button>
```

**Why this pattern:**
- Type-safe variants
- Consistent styling across app
- Easy to override with className
- Accessible by default

## 3. Reusable Component Patterns

### BlogCard with Selection State
```typescript
interface BlogCardProps {
  blog: Blog;
  onClick: (id: string) => void;
  isSelected?: boolean;
}

export const BlogCard = ({ blog, onClick, isSelected }: BlogCardProps) => {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:shadow-md",
        isSelected && "ring-2 ring-primary"  // Conditional styling
      )}
      onClick={() => onClick(blog.id)}
    >
      {/* Card content */}
    </Card>
  );
};
```

**Key concepts:**
- Controlled component (parent manages selection)
- Conditional styling with `cn()` utility
- Type-safe props interface

### BlogList with Loading States
```typescript
export const BlogList = ({ blogs, onBlogClick, selectedBlogId, isLoading }) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!blogs || blogs.length === 0) {
    return <EmptyState />;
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
```

**Pattern:**
- Early returns for different states
- Loading, empty, and success states
- Keys on list items
- Props passed down to child components

## 4. Form Handling

### Controlled Form Component
```typescript
export const CreateBlogForm = ({ onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    author: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
        disabled={isSubmitting}
      />
      {/* More fields... */}
    </form>
  );
};
```

**Benefits:**
- Controlled inputs (React owns the state)
- Single change handler for all inputs
- Form validation via HTML5
- Disabled state during submission

## 5. Routing Setup

### App Component with Routes
```typescript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBlog />} />
      </Routes>
    </Router>
  );
}
```

### Navigation
```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Navigate programmatically
navigate('/create');

// Go back
navigate(-1);
```

## 6. Split-Panel Layout

### Home Page Layout
```typescript
export const Home = () => {
  const [selectedBlogId, setSelectedBlogId] = useState<string>();

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <h1>Blog App</h1>
        <Button onClick={() => navigate('/create')}>Create</Button>
      </header>

      {/* Main content - Split layout */}
      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          {/* Left panel */}
          <div className="overflow-y-auto">
            <BlogList onBlogClick={setSelectedBlogId} />
          </div>

          {/* Right panel */}
          <div className="overflow-y-auto">
            <BlogDetail blogId={selectedBlogId} />
          </div>
        </div>
      </div>
    </div>
  );
};
```

**Layout features:**
- Flexbox for vertical stacking
- Grid for horizontal split
- Independent scrolling in each panel
- Responsive (stacks on mobile)

## 7. TypeScript Types

### API Types
```typescript
export interface Blog {
  id: string;
  title: string;
  body: string;
  author: string;
}

export interface CreateBlogInput {
  title: string;
  body: string;
  author: string;
}
```

### Component Props Types
```typescript
interface BlogCardProps {
  blog: Blog;
  onClick: (id: string) => void;
  isSelected?: boolean;  // Optional prop
}
```

## 8. Utility Functions

### `cn()` - Class Name Merger
```typescript
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Usage
<div className={cn(
  "base-class",
  isActive && "active-class",
  className  // Allow prop overrides
)} />
```

**Why this utility:**
- Combines class names intelligently
- Resolves Tailwind conflicts (e.g., `p-4` overrides `p-2`)
- Handles conditional classes cleanly

## 9. QueryClient Configuration

### Main.tsx Setup
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,  // Don't refetch when tab gains focus
      retry: 1,                      // Retry failed requests once
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);
```

## 10. API Service Layer

### Centralized API Functions
```typescript
const API_BASE_URL = 'http://localhost:3001';

export const blogApi = {
  getBlogs: async (): Promise<Blog[]> => {
    const response = await fetch(`${API_BASE_URL}/blogs`);
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  },

  getBlogById: async (id: string): Promise<Blog> => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  },

  createBlog: async (blog: CreateBlogInput): Promise<Blog> => {
    const response = await fetch(`${API_BASE_URL}/blogs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blog),
    });
    if (!response.ok) throw new Error('Failed to create');
    return response.json();
  },
};
```

**Benefits:**
- Single source of truth for API endpoints
- Easy to modify base URL
- Type-safe responses
- Centralized error handling

## 11. Common Patterns

### Loading Spinner
```typescript
import { Loader2 } from 'lucide-react';

<Loader2 className="h-8 w-8 animate-spin text-primary" />
```

### Empty State
```typescript
if (!data || data.length === 0) {
  return <p className="text-muted-foreground">No data found</p>;
}
```

### Error State
```typescript
if (error) {
  return (
    <div className="text-center">
      <h2 className="text-destructive">Error</h2>
      <p>{error.message}</p>
    </div>
  );
}
```

## 12. Styling Patterns

### Responsive Classes
```typescript
<div className="
  grid 
  grid-cols-1        // Mobile: 1 column
  lg:grid-cols-2     // Desktop: 2 columns
  gap-6
">
```

### Spacing Utilities
```typescript
className="space-y-4"  // Vertical spacing between children
className="gap-6"      // Grid/flex gap
className="p-4"        // Padding
className="mb-4"       // Margin bottom
```

### Color Utilities
```typescript
className="bg-primary text-primary-foreground"
className="text-muted-foreground"
className="border-border"
className="hover:bg-accent"
```

## Summary

These patterns provide:
- ✅ Type safety
- ✅ Code reusability
- ✅ Maintainability
- ✅ Performance
- ✅ Developer experience

Copy and adapt these patterns for your own projects!
