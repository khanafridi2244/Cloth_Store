import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Heart,
  PackageSearch,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";
import type { Category } from "../types";

export const Navbar: React.FC = () => {
  const { itemCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catDropdown, setCatDropdown] = useState(false);

  useEffect(() => {
    api
      .get<Category[]>("/categories")
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileOpen(false);
    } else {
      navigate("/shop");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E6DDD0]">
      {/* Announcement Bar */}
      <div className="bg-[#2C1E16] text-[#FAF7F2] text-xs py-2 px-4 text-center tracking-wide">
        <span>Complimentary Cash on Delivery across Pakistan on orders above Rs. 5,000</span>
        <span className="mx-2 text-[#D4AF37]">|</span>
        <Link to="/track-order" className="underline hover:text-[#D4AF37] transition-colors">
          Track Your Order
        </Link>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-full bg-[#2C1E16] text-[#D4AF37] flex items-center justify-center font-serif-display text-lg font-bold tracking-wider border border-[#B8860B]/40">
              ZL
            </div>
            <div>
              <span className="font-serif-display text-xl sm:text-2xl font-semibold tracking-tight text-[#2C1E16] block leading-none">
                Zari &amp; Loom
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
                Pakistani Textile House
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2C1E16]">
            <Link to="/" className="hover:text-[#B8860B] transition-colors">
              Home
            </Link>
            <Link to="/shop" className="hover:text-[#B8860B] transition-colors">
              Shop
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatDropdown(true)}
              onMouseLeave={() => setCatDropdown(false)}
            >
              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="flex items-center gap-1 hover:text-[#B8860B] transition-colors py-2"
              >
                Categories <ChevronDown className="w-4 h-4" />
              </button>
              {catDropdown && (
                <div className="absolute left-0 top-full w-[520px] bg-white border border-[#E6DDD0] shadow-xl rounded-xl p-5 grid grid-cols-2 gap-4 z-50">
                  {categories.map((cat) => (
                    <div key={cat._id} className="space-y-1">
                      <Link
                        to={`/category/${cat.slug}`}
                        onClick={() => setCatDropdown(false)}
                        className="font-serif-display font-semibold text-[#2C1E16] hover:text-[#B8860B] block text-sm"
                      >
                        {cat.name}
                      </Link>
                      <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                        {cat.subcategories.slice(0, 4).map((sub) => (
                          <Link
                            key={sub.slug}
                            to={`/category/${cat.slug}?subcategory=${encodeURIComponent(sub.name)}`}
                            onClick={() => setCatDropdown(false)}
                            className="text-xs text-[#6E5D53] hover:text-[#2C1E16]"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link to="/about" className="hover:text-[#B8860B] transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="hover:text-[#B8860B] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Search Bar (Desktop) */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative flex-1 max-w-xs">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lawn, silk, cotton..."
              className="w-full pl-4 pr-10 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-full focus:outline-none focus:border-[#B8860B] text-[#2C1E16] placeholder-[#6E5D53]/70"
            />
            <button
              type="submit"
              aria-label="Search fabrics"
              className="absolute right-3 text-[#6E5D53] hover:text-[#B8860B]"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/track-order"
              title="Track Order"
              className="hidden sm:flex p-2 text-[#2C1E16] hover:text-[#B8860B] transition-colors"
            >
              <PackageSearch className="w-5 h-5" />
            </Link>

            <Link
              to={user ? "/account?tab=wishlist" : "/login"}
              title="Wishlist"
              className="hidden sm:flex p-2 text-[#2C1E16] hover:text-[#B8860B] transition-colors"
            >
              <Heart className="w-5 h-5" />
            </Link>

            <Link
              to={user ? "/account" : "/login"}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E6DDD0] hover:border-[#B8860B] text-sm font-medium text-[#2C1E16] transition-colors"
            >
              <User className="w-4 h-4 text-[#B8860B]" />
              <span className="hidden sm:inline">
                {user ? user.name.split(" ")[0] : "My Account"}
              </span>
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2C1E16] text-[#FAF7F2] hover:bg-[#4A3528] transition-colors text-sm font-medium"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-[#B8860B] text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#2C1E16]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t border-[#E6DDD0] px-4 py-5 space-y-4">
          <form onSubmit={handleSearch} className="flex items-center relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fabrics by name or type..."
              className="w-full pl-4 pr-10 py-2.5 text-sm bg-white border border-[#E6DDD0] rounded-lg focus:outline-none focus:border-[#B8860B]"
            />
            <button type="submit" className="absolute right-3 text-[#6E5D53]">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-2 px-3 bg-white rounded-lg border border-[#E6DDD0]">
              Home
            </Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="py-2 px-3 bg-white rounded-lg border border-[#E6DDD0]">
              Shop All
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="py-2 px-3 bg-white rounded-lg border border-[#E6DDD0]">
              About Us
            </Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-2 px-3 bg-white rounded-lg border border-[#E6DDD0]">
              Contact
            </Link>
            <Link to="/track-order" onClick={() => setMobileOpen(false)} className="py-2 px-3 bg-white rounded-lg border border-[#E6DDD0]">
              Track Order
            </Link>
            <Link to={user ? "/account" : "/login"} onClick={() => setMobileOpen(false)} className="py-2 px-3 bg-white rounded-lg border border-[#E6DDD0]">
              My Account
            </Link>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53] mb-2">
              Fabric Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs px-3 py-1.5 bg-white border border-[#E6DDD0] rounded-full text-[#2C1E16]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
