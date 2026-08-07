import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import useDarkMode from "../hooks/useDarkMode";

function Navbar() {
  const [dark, setDark] = useDarkMode();

  return (
    <nav className="border-b bg-white dark:bg-gray-900 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tight dark:text-white">
          Brothers Clothes
        </Link>
        <div className="flex items-center gap-8 text-sm font-medium uppercase tracking-wide">
          <Link to="/" className="hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">Home</Link>
          <Link to="/catalog" className="hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">All Products</Link>
          <Link to="/catalog?category=Men" className="hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">Men</Link>
          <Link to="/catalog?category=Women" className="hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">Women</Link>
          <Link to="/catalog?category=Kids" className="hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">Kids</Link>
          <Link to="/contact" className="hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">Contact</Link>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <Sun size={16} className="text-yellow-400" />
            ) : (
              <Moon size={16} className="text-gray-600" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;