import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          Brothers Clothes
        </Link>
        <div className="flex gap-8 text-sm font-medium uppercase tracking-wide">
          <Link to="/" className="hover:text-gray-500">Home</Link>
          <Link to="/catalog" className="hover:text-gray-500">All Products</Link>
          <Link to="/catalog?category=Men" className="hover:text-gray-500">Men</Link>
          <Link to="/catalog?category=Women" className="hover:text-gray-500">Women</Link>
          <Link to="/catalog?category=Kids" className="hover:text-gray-500">Kids</Link>
          <Link to="/contact" className="hover:text-gray-500">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;