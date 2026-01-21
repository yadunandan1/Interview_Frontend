# CA Monk Blog UI - Complete Implementation Guide

## 📋 Overview

This is a modern, clean blog application inspired by CA Monk's design, built with React, TypeScript, TailwindCSS, TanStack Query, and shadcn/ui components.

## 🎨 Design Features

### Header
- Clean navigation bar with logo on the left
- Menu items: Tools, Practice, Events, Job Board, Points
- Profile button on the right
- White background with subtle shadow
- Sticky positioning for persistent navigation

### Two-Panel Layout
The application features a master-detail layout exactly like CA Monk:

#### LEFT PANEL - Latest Articles Sidebar (~25% width)
- Narrow vertical section showing blog cards
- Each card displays:
  - Category badge (uppercase, colored)
  - Title (bold, 2-line clamp)
  - Description (small text, 2-line clamp)
  - Timestamp (right-aligned)
- Clean white cards with borders and subtle shadows
- Cards stacked vertically, scrollable
- Active card highlighted with indigo border

#### RIGHT PANEL - Blog Detail View (~75% width)
- Large main content area
- Cover image (full width, rounded edges)
- Category badge and read time
- Large bold title
- Share button
- Metadata table showing:
  - Category
  - Read time
  - Publication date
- Full blog content with:
  - Rich text formatting
  - Quote block styling
  - Bullet points
  - Author information

### Footer
- Dark background (#1A1A1A)
- Four-column layout:
  - Brand info
  - Resources links
  - Platform links
  - Connect (social media)
- Bottom bar with copyright and legal links

## 🗂️ Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Top navigation bar
│   │   ├── Footer.tsx          # Footer with links
│   │   ├── Layout.tsx          # Main layout wrapper
│   │   └── index.ts            # Layout exports
│   ├── ui/                     # shadcn/ui components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── table.tsx
│   │   └── textarea.tsx
│   ├── BlogCard.tsx            # Sidebar blog card
│   ├── BlogDetail.tsx          # Main blog content
│   ├── BlogList.tsx            # List of blog cards
│   └── CreateBlogForm.tsx      # Blog creation form
├── pages/
│   ├── Home.tsx                # Main page with two-panel layout
│   └── CreateBlog.tsx          # Blog creation page
├── hooks/
│   ├── useBlog.ts              # Single blog fetching
│   ├── useBlogs.ts             # Multiple blogs fetching
│   └── useCreateBlog.ts        # Blog creation mutation
├── services/
│   └── api.ts                  # API service layer
├── lib/
│   └── utils.ts                # Utility functions (cn, formatDistanceToNow)
├── App.tsx                     # App router
└── main.tsx                    # Entry point
```

## 🚀 Features Implemented

### 1. Data Fetching with TanStack Query
- `GET /blogs` → Fetches all blogs for sidebar
- `GET /blogs/:id` → Fetches selected blog details
- `POST /blogs` → Creates new blog
- Automatic caching and refetching
- Loading and error states

### 2. State Management
- `selectedBlogId` tracks which blog is currently displayed
- First blog auto-selected on page load
- Clicking sidebar card updates right panel only (no expansion)

### 3. Responsive Design
- Desktop: Two-panel layout (sidebar + main content)
- Tablet: Adjusted spacing and sizing
- Mobile: Sidebar becomes drawer/full-width
- All components responsive with Tailwind breakpoints

### 4. Styling
- TailwindCSS for all styling
- shadcn/ui component library
- Custom scrollbar styling
- Clean spacing and shadows
- Color scheme matching CA Monk (indigo/blue accent)

### 5. Component Features

#### BlogCard
- Category icon and color coding
- Formatted date display
- Active state highlighting
- Hover effects
- Click handler

#### BlogDetail
- Cover image with fallback
- Metadata table
- Rich content formatting
- Quote blocks
- Bullet point lists
- Share functionality
- Author information

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start JSON server (backend mock)
npm run server

# Start development server (separate terminal)
npm run dev
```

The app will be available at `http://localhost:5173`
JSON server runs at `http://localhost:3001`

## 🛠️ Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS 4** - Styling
- **TanStack Query v5** - Data fetching & caching
- **React Router v7** - Routing
- **shadcn/ui** - UI components
- **Lucide React** - Icons
- **json-server** - Mock backend

## 📱 Pages

### Home Page (`/`)
- Hero section with title and tagline
- Two-panel layout:
  - Left: Latest articles sidebar
  - Right: Selected blog detail
- Auto-loads first blog
- Responsive design

### Create Blog Page (`/create`)
- Form for creating new blog posts
- Fields:
  - Title
  - Description
  - Body
  - Author
  - Category (multi-select)
  - Cover image URL
- Success notification
- Auto-redirect after creation

## 🎯 Key Features

### Master-Detail Pattern
- Sidebar shows all blogs
- Clicking a card updates ONLY the right panel
- NO expanding below cards
- Pure side-by-side layout

### Loading States
- Skeleton/spinner for blog list
- Loading indicator for blog detail
- Smooth transitions

### Error Handling
- Network error display
- Image fallback handling
- Server status checking

### Performance
- React Query caching
- Optimized re-renders
- Lazy loading images
- Smooth scrolling

## 🎨 Design Tokens

### Colors
- Primary: Indigo (#6366F1)
- Background: Gray-50 (#F9FAFB)
- Text: Gray-900 (#111827)
- Border: Gray-200 (#E5E7EB)

### Typography
- Headings: Bold, Gray-900
- Body: Regular, Gray-700
- Captions: Small, Gray-600

### Spacing
- Container: max-w-[1600px]
- Sidebar: lg:col-span-3 (~25%)
- Main: lg:col-span-9 (~75%)
- Padding: 6 (24px)
- Gap: 6 (24px)

## 🔄 Data Flow

1. User lands on home page
2. TanStack Query fetches all blogs
3. First blog auto-selected
4. Blog detail loads in right panel
5. User clicks different blog card
6. Only right panel updates
7. TanStack Query caches all data

## 📝 Example Blog Structure

```json
{
  "id": "1",
  "title": "The Future of Fintech in 2024",
  "description": "Exploring how new technologies are reshaping the financial landscape",
  "body": "Full blog content here...",
  "author": "Arjun Mehta",
  "category": ["FINANCE", "AI"],
  "coverImage": "https://...",
  "date": "2023-10-24"
}
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🤝 Contributing

This is an interview/demo project showcasing modern React patterns and clean UI design.

## 📄 License

MIT License - feel free to use this as a reference or starting point for your projects.

---

**Built with ❤️ following CA Monk's design philosophy**
