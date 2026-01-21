import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">🎓</span>
            </div>
            <span className="text-xl font-bold text-gray-900">CA MONK</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Tools
            </Link>
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Practice
            </Link>
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Events
            </Link>
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Job Board
            </Link>
            <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Points
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <Link to="/create">
              <Button variant="outline" size="sm">
                Create Blog
              </Button>
            </Link>
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              Profile
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
