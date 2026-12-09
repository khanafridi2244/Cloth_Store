import React, { useEffect, useState, useMemo } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import api from "../api/client";
import type { Category, Product } from "../types";
import ProductCard from "../components/ProductCard";

const QUICK_WEAVES = [
  "Cotton",
  "Lawn",
  "Silk",
  "Chiffon",
  "Khaddar",
  "Linen",
  "Velvet",
  "Organza",
  "Georgette",
  "Jacquard",
  "Denim",
  "Marina",
];

export const Shop: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilters, setMobileFilters] = useState(false);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(
    searchParams.get("subcategory") || "All"
  );
  const [season, setSeason] = useState<string>(searchParams.get("season") || "All");
  const [selectedColor, setSelectedColor] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sort, setSort] = useState<string>(searchParams.get("sort") || "newest");

  useEffect(() => {
    api
      .get<Category[]>("/categories")
      .then((res) => {
        setCategories(res.data);
        if (slug) {
          const matched = res.data.find((c) => c.slug === slug);
          if (matched) setSelectedCategory(matched.name);
        } else {
          setSelectedCategory("All");
        }
      })
      .catch(() => {});
  }, [slug]);

  useEffect(() => {
    const qSearch = searchParams.get("search") || "";
    const qSub = searchParams.get("subcategory") || "All";
    setSearch(qSearch);
    setSelectedSubcategory(qSub);
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== "All") params.set("category", selectedCategory);
        if (selectedSubcategory !== "All") params.set("subcategory", selectedSubcategory);
        if (search.trim()) params.set("search", search.trim());
        if (season !== "All") params.set("season", season);
        if (selectedColor !== "All") params.set("color", selectedColor);
        if (maxPrice < 5000) params.set("maxPrice", String(maxPrice));
        if (searchParams.get("featured") === "true") params.set("featured", "true");
        if (searchParams.get("newArrival") === "true") params.set("newArrival", "true");
        if (searchParams.get("specialOffer") === "true") params.set("specialOffer", "true");
        params.set("sort", sort);

        const { data } = await api.get<{ products: Product[] }>(`/products?${params.toString()}`);
        setProducts(data.products);
      } catch (err) {
        console.error("Error loading products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory, selectedSubcategory, search, season, selectedColor, maxPrice, sort, searchParams]);

  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.name === selectedCategory),
    [categories, selectedCategory]
  );

  const availableColors = ["Ivory", "Gold", "Brown", "White", "Beige", "Rose", "Emerald", "Indigo"];

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedSubcategory("All");
    setSeason("All");
    setSelectedColor("All");
    setMaxPrice(5000);
    setSort("newest");
    setSearchParams({});
  };

  return (
    <div className="atelier-surface min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="bg-white rounded-3xl border border-[#E5DAC9] p-6 sm:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <nav className="text-xs text-[#7D6A5B] mb-2 flex items-center gap-2">
                <Link to="/" className="hover:text-[#B58938]">Home</Link>
                <span>/</span>
                <span className="text-[#382920] font-semibold">
                  {selectedCategory !== "All" ? selectedCategory : "All Fabrics"}
                </span>
              </nav>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#382920]">
                {selectedCategory !== "All" ? selectedCategory : "The Fabric Archive"}
              </h1>
              <p className="text-sm text-[#5C493C] mt-2 max-w-2xl">
                {activeCategoryObj?.description ||
                  "Every weave is priced in Pakistani Rupees (PKR) per meter and cut fresh from the bolt to your order."}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilters(!mobileFilters)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-[#F6F1E7] border border-[#E5DAC9] rounded-full text-sm font-medium text-[#382920]"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-4 py-2.5 bg-[#FBF9F5] border border-[#E5DAC9] rounded-full text-sm text-[#382920] focus:outline-none focus:border-[#B58938]"
              >
                <option value="newest">Sort: Newest Weaves</option>
                <option value="popular">Sort: Most Popular</option>
                <option value="price_asc">Price: Low to High (PKR/m)</option>
                <option value="price_desc">Price: High to Low (PKR/m)</option>
              </select>
            </div>
          </div>

          {/* Quick Fabric Type Strip */}
          <div className="mt-6 pt-5 border-t border-[#F2ECE1] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSearch("")}
              className={`text-xs px-3.5 py-1.5 rounded-full border font-medium transition-colors ${
                !search
                  ? "bg-[#382920] text-[#FBF9F5] border-[#382920]"
                  : "bg-[#FBF9F5] text-[#5C493C] border-[#E5DAC9] hover:border-[#B58938]"
              }`}
            >
              All Types
            </button>
            {QUICK_WEAVES.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setSearch(w)}
                className={`text-xs px-3.5 py-1.5 rounded-full border font-medium transition-colors ${
                  search.toLowerCase() === w.toLowerCase()
                    ? "bg-[#B58938] text-white border-[#B58938]"
                    : "bg-[#FBF9F5] text-[#5C493C] border-[#E5DAC9] hover:border-[#B58938]"
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:col-span-3 space-y-6 ${mobileFilters ? "block" : "hidden lg:block"}`}>
            <div className="bg-white rounded-2xl border border-[#E5DAC9] p-5 space-y-6 sticky top-28">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl font-semibold text-[#382920]">
                  Refine Weaves
                </h2>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs text-[#B58938] hover:underline font-semibold"
                >
                  Reset
                </button>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search fabric..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#FBF9F5] border border-[#E5DAC9] rounded-full focus:outline-none focus:border-[#B58938]"
                />
                <Search className="w-4 h-4 text-[#7D6A5B] absolute left-3 top-2.5" />
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#7D6A5B] mb-2.5">
                  Fabric Chapter
                </h3>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedSubcategory("All");
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                      selectedCategory === "All"
                        ? "bg-[#382920] text-[#FBF9F5] font-medium"
                        : "text-[#382920] hover:bg-[#F6F1E7]"
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat._id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setSelectedSubcategory("All");
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between transition-colors ${
                        selectedCategory === cat.name
                          ? "bg-[#382920] text-[#FBF9F5] font-medium"
                          : "text-[#382920] hover:bg-[#F6F1E7]"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs opacity-75">{cat.productCount ?? ""}</span>
                    </button>
                  ))}
                </div>
              </div>

              {activeCategoryObj && activeCategoryObj.subcategories.length > 0 && (
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#7D6A5B] mb-2.5">
                    Subcategory
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedSubcategory("All")}
                      className={`text-xs px-2.5 py-1 rounded-full border ${
                        selectedSubcategory === "All"
                          ? "bg-[#B58938] text-white border-[#B58938]"
                          : "bg-[#FBF9F5] text-[#382920] border-[#E5DAC9]"
                      }`}
                    >
                      All
                    </button>
                    {activeCategoryObj.subcategories.map((sub) => (
                      <button
                        key={sub.slug}
                        type="button"
                        onClick={() => setSelectedSubcategory(sub.name)}
                        className={`text-xs px-2.5 py-1 rounded-full border ${
                          selectedSubcategory === sub.name
                            ? "bg-[#B58938] text-white border-[#B58938]"
                            : "bg-[#FBF9F5] text-[#382920] border-[#E5DAC9]"
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold uppercase tracking-widest text-[#7D6A5B]">
                    Max Price / Meter
                  </span>
                  <span className="font-bold text-[#382920]">Rs. {maxPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#B58938]"
                />
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#7D6A5B] mb-2.5">
                  Season
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {["All", "Summer", "Winter", "All Season"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`text-xs py-1.5 px-2 rounded-full border ${
                        season === s
                          ? "bg-[#382920] text-[#FBF9F5] border-[#382920]"
                          : "bg-[#FBF9F5] text-[#382920] border-[#E5DAC9]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#7D6A5B] mb-2.5">
                  Color Palette
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {["All", ...availableColors].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`text-xs px-2.5 py-1 rounded-full border ${
                        selectedColor === c
                          ? "bg-[#382920] text-[#FBF9F5] border-[#382920]"
                          : "bg-[#FBF9F5] text-[#382920] border-[#E5DAC9]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4 text-sm text-[#5C493C]">
              <span>
                Showing <strong className="text-[#382920]">{products.length}</strong> fabrics
              </span>
              {(selectedCategory !== "All" || search || season !== "All" || selectedColor !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#382920] bg-[#F2ECE1] px-3 py-1 rounded-full"
                >
                  <X className="w-3 h-3" /> Clear Filters
                </button>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-80 bg-[#F2ECE1] rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E5DAC9] p-12 text-center space-y-3">
                <h3 className="font-serif-display text-2xl text-[#382920]">
                  No Fabrics Match Your Filters
                </h3>
                <p className="text-sm text-[#7D6A5B]">
                  Try clearing your search or adjusting the price slider.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#382920] text-[#FBF9F5] text-sm font-medium"
                >
                  View All Fabrics
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
