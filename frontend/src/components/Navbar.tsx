import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Heart,
  PackageSearch,
  Sparkles,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";
import type { Category } from "../types";

export const Navbar: React.FC = () => {
  const { itemCount, totalMeters } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [categories, setCategories] = useState<Category[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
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
    } else {
      navigate("/shop");
    }
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const isActive = (path: string) =>
    location.pathname === path ? "text-[#B58938]" : "text-[#382920]";

  return (
    <header className="sticky top-0 z-50 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5DAC9]">
      {/* Delicate Warm Cream Top Atelier Ribbon */}
      <div className="bg-[#F2ECE1] text-[#5C493C] text-[11px] sm:text-xs py-2 px-4 border-b border-[#E5DAC9]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <span className="hidden sm:inline tracking-wide">
            Cut Fresh From The Bolt &bull; Priced Per Meter in PKR
          </span>
          <span className="mx-auto sm:mx-0 font-medium text-[#382920] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B58938]" />
            Complimentary Cash on Delivery across Pakistan over Rs. 5,000
          </span>
          <Link
            to="/track-order"
            className="hidden sm:inline-flex items-center gap-1 font-semibold text-[#382920] hover:text-[#B58938] transition-colors"
          >
            Track Parcel
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Editorial Brand Mark */}
          <Link to="/" className="flex items-center gap-3.5 shrink-0 group">
            <div className="w-11 h-11 rounded-full bg-[#F6F1E7] border border-[#C9A45C] flex items-center justify-center font-serif-display text-lg font-bold text-[#382920] group-hover:bg-[#382920] group-hover:text-[#FBF9F5] transition-colors">
              Z&amp;L
            </div>
            <div>
              <span className="font-serif-display text-2xl font-semibold tracking-tight text-[#382920] block leading-none">
                Zari &amp; Loom
              </span>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#B58938] font-semibold mt-0.5 block">
                Heritage Textile Atelier
              </span>
            </div>
          </Link>

          {/* Center Editorial Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] uppercase tracking-[0.12em] font-semibold">
            <Link to="/" className={`${isActive("/")} hover:text-[#B58938] transition-colors`}>
              Home
            </Link>
            <Link
              to="/shop"
              className={`${isActive("/shop")} hover:text-[#B58938] transition-colors`}
            >
              Shop Fabrics
            </Link>

            {/* Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setCatDropdown(true)}
              onMouseLeave={() => setCatDropdown(false)}
            >
              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="flex items-center gap-1 text-[#382920] hover:text-[#B58938] transition-colors py-3 uppercase tracking-[0.12em]"
              >
                Weaves <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {catDropdown && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-[640px] bg-[#FFFFFF] border border-[#E5DAC9] shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-5 z-50 normal-case tracking-normal">
                  {categories.map((cat) => (
                    <div
                      key={cat._id}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FBF9F5] transition-colors"
                    >
                      <img
                        src={cat.image || "/images/fabrics/cotton-ivory.jpg"}
                        alt={cat.name}
                        className="w-12 h-12 rounded-lg object-cover border border-[#E5DAC9] shrink-0"
                      />
                      <div className="space-y-1">
                        <Link
                          to={`/category/${cat.slug}`}
                          onClick={() => setCatDropdown(false)}
                          className="font-serif-display text-base font-semibold text-[#382920] hover:text-[#B58938] block"
                        >
                          {cat.name}
                        </Link>
                        <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                          {cat.subcategories.slice(0, 4).map((sub) => (
                            <Link
                              key={sub.slug}
                              to={`/category/${cat.slug}?subcategory=${encodeURIComponent(sub.name)}`}
                              onClick={() => setCatDropdown(false)}
                              className="text-[11px] text-[#7D6A5B] hover:text-[#382920]"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`${isActive("/about")} hover:text-[#B58938] transition-colors`}
            >
              Our Craft
            </Link>
            <Link
              to="/contact"
              className={`${isActive("/contact")} hover:text-[#B58938] transition-colors`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search fabrics"
              className="p-2.5 rounded-full text-[#382920] hover:bg-[#F2ECE1] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              to="/track-order"
              title="Track Order"
              className="hidden sm:flex p-2.5 rounded-full text-[#382920] hover:bg-[#F2ECE1] transition-colors"
            >
              <PackageSearch className="w-[18px] h-[18px]" />
            </Link>

            <Link
              to={user ? "/account?tab=wishlist" : "/login"}
              title="Saved Wishlist"
              className="hidden sm:flex p-2.5 rounded-full text-[#382920] hover:bg-[#F2ECE1] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
            </Link>

            <Link
              to={user ? "/account" : "/login"}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5DAC9] bg-white hover:border-[#B58938] text-xs font-semibold text-[#382920] transition-colors"
            >
              <User className="w-3.5 h-3.5 text-[#B58938]" />
              <span>{user ? user.name.split(" ")[0] : "Account"}</span>
            </Link>

            <Link
              to="/cart"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#382920] text-[#FBF9F5] hover:bg-[#5C493C] transition-colors text-xs font-semibold"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>
                {itemCount > 0 ? `${totalMeters}m` : "Bag"}
              </span>
              {itemCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#B58938] text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#382920]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="pb-4 pt-1 border-t border-[#E5DAC9]">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative flex items-center">
              <Search className="w-4 h-4 text-[#7D6A5B] absolute left-4" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by fabric name, weave (e.g. Banarsi, Khaddar, Organza, Egyptian Cotton)..."
                className="w-full pl-11 pr-28 py-3 text-sm bg-white border border-[#E5DAC9] rounded-full focus:outline-none focus:border-[#B58938] text-[#382920]"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-5 py-1.5 rounded-full bg-[#382920] text-[#FBF9F5] text-xs font-semibold hover:bg-[#B58938] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FBF9F5] border-t border-[#E5DAC9] px-4 py-5 space-y-4">
          <form onSubmit={handleSearch} className="flex items-center relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fabrics..."
              className="w-full pl-4 pr-10 py-2.5 text-sm bg-white border border-[#E5DAC9] rounded-full"
            />
            <button type="submit" className="absolute right-3.5 text-[#7D6A5B]">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-2.5 px-3.5 bg-white rounded-xl border border-[#E5DAC9]">
              Home
            </Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="py-2.5 px-3.5 bg-white rounded-xl border border-[#E5DAC9]">
              Shop Fabrics
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="py-2.5 px-3.5 bg-white rounded-xl border border-[#E5DAC9]">
              Our Craft
            </Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-2.5 px-3.5 bg-white rounded-xl border border-[#E5DAC9]">
              Contact
            </Link>
            <Link to="/track-order" onClick={() => setMobileOpen(false)} className="py-2.5 px-3.5 bg-white rounded-xl border border-[#E5DAC9]">
              Track Order
            </Link>
            <Link to={user ? "/account" : "/login"} onClick={() => setMobileOpen(false)} className="py-2.5 px-3.5 bg-white rounded-xl border border-[#E5DAC9]">
              My Account
            </Link>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#7D6A5B] mb-2">
              Browse By Weave
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs px-3 py-1.5 bg-white border border-[#E5DAC9] rounded-full text-[#382920]"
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
