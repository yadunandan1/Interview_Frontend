# React Blog Application

A modern, full-featured blog application built with React, TanStack Query, TailwindCSS, and shadcn/ui components.

## 🚀 Features

- **View All Blogs**: Browse a list of all blog posts in the left panel
- **Blog Details**: Click on any blog to view its full content in the right panel
- **Create New Blogs**: Add new blog posts with a clean, intuitive form
- **Responsive Design**: Beautiful split-panel layout that works on all devices
- **Real-time Updates**: Automatic data synchronization using TanStack Query
- **Loading States**: Smooth loading indicators for better UX
- **Error Handling**: Graceful error messages and fallbacks

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **TanStack Query** - Server state management & data fetching
- **TailwindCSS** - Utility-first styling
- **shadcn/ui** - Accessible component library
- **React Router** - Client-side routing
- **JSON Server** - Mock REST API
- **Vite** - Build tool

## 📁 Project Structure

```
Frontend-Interview/
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   └── label.tsx
│   │   ├── BlogCard.tsx           # Individual blog card component
│   │   ├── BlogList.tsx           # List of blog cards
│   │   ├── BlogDetail.tsx         # Blog detail view
│   │   └── CreateBlogForm.tsx     # Form for creating blogs
│   ├── pages/
│   │   ├── Home.tsx               # Main page with split layout
│   │   └── CreateBlog.tsx         # Create blog page
│   ├── hooks/
│   │   ├── useBlogs.ts            # Fetch all blogs
│   │   ├── useBlog.ts             # Fetch single blog
│   │   └── useCreateBlog.ts       # Create blog mutation
│   ├── services/
│   │   └── api.ts                 # API functions & types
│   ├── lib/
│   │   └── utils.ts               # Utility functions (cn)
│   ├── App.tsx                    # Main app with routing
│   ├── main.tsx                   # App entry point with QueryClient
│   └── index.css                  # Global styles with Tailwind
├── db.json                        # Mock database
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── tsconfig.json                  # TypeScript configuration
└── vite.config.ts                 # Vite configuration
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Frontend-Interview
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

1. Start the JSON Server (in one terminal):
```bash
npm run server
```
This starts the mock API server on `http://localhost:3001`

2. Start the development server (in another terminal):
```bash
npm run dev
```
This starts the React app on `http://localhost:5173`

3. Open your browser and navigate to `http://localhost:5173`

## 📖 Usage Guide

### Viewing Blogs

1. On the home page, you'll see a split-panel layout
2. The left panel shows all available blogs
3. Click on any blog card to view its full details in the right panel
4. Selected blog is highlighted with a border

### Creating a Blog

1. Click the "Create New Blog" button in the header
2. Fill in the form with:
   - **Title**: Your blog post title
   - **Author**: Your name
   - **Content**: Full blog post content
3. Click "Create Blog Post" to submit
4. You'll be automatically redirected to the home page
5. Your new blog will appear in the list

## 🎨 Design Features

- **Clean UI**: Modern, minimalist design using shadcn/ui components
- **Responsive Layout**: Adapts seamlessly from desktop to mobile
- **Smooth Transitions**: Hover effects and loading animations
- **Accessible**: Keyboard navigation and screen reader support
- **Dark Mode Ready**: CSS variables for easy theme switching

## 🔧 API Endpoints

The application uses the following REST API endpoints:

- `GET /blogs` - Fetch all blogs
- `GET /blogs/:id` - Fetch a single blog by ID
- `POST /blogs` - Create a new blog

### Blog Data Structure

```typescript
interface Blog {
  id: string;
  title: string;
  body: string;
  author: string;
}
```

## 🧩 Key Components

### BlogCard
Displays a blog preview with title, author, and excerpt. Supports selection state.

### BlogList
Renders a list of BlogCard components with loading and empty states.

### BlogDetail
Shows the full blog content with proper formatting and styling.

### CreateBlogForm
A controlled form component for creating new blog posts with validation.

## 🪝 Custom Hooks

### useBlogs()
Fetches all blogs with automatic caching and refetching.

### useBlog(id)
Fetches a single blog by ID with conditional fetching.

### useCreateBlog()
Mutation hook for creating blogs with automatic cache invalidation.

## 🎯 TanStack Query Features Used

- Query caching with 5-minute stale time
- Automatic background refetching
- Optimistic updates
- Query invalidation after mutations
- Loading and error states
- Retry logic

## 🎨 TailwindCSS Setup

The project uses a custom Tailwind configuration with:
- CSS variables for theming
- shadcn/ui color palette
- Custom border radius values
- Responsive breakpoints
- Dark mode support (class-based)

## 🔒 TypeScript Configuration

The project uses strict TypeScript settings:
- Path aliases (`@/*` → `src/*`)
- Strict mode enabled
- Verbatim module syntax
- No unused variables/parameters

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON Server
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### JSON Server Not Running

Make sure JSON Server is running on port 3001:
```bash
npm run server
```

### Port Already in Use

If port 5173 is in use, Vite will automatically use the next available port.

### CSS Not Loading

Make sure TailwindCSS is properly configured and PostCSS is installed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for learning modern React development practices.
