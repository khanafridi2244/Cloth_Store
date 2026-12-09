import React, { useEffect, useState, useMemo } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import api from "../api/client";
import type { Category, Product } from "../types";
import ProductCard from "../components/ProductCard";

export const Shop: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilters, setMobileFilters] = useState(false);

  // Filter states
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(
    searchParams.get("subcategory") || "All"
  );
  const [season, setSeason] = useState<string>(searchParams.get("season") || "All");
  const [selectedColor, setSelectedColor] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sort, setSort] = useState<string>(searchParams.get("sort") || "newest");

  // Load categories
  useEffect(() => {
    api
      .get<Category[]>("/categories")
      .then((res) => {
        setCategories(res.data);
        if (slug) {
          const matched = res.data.find((c) => c.slug === slug);
          if (matched) setSelectedCategory(matched.name);
        }
      })
      .catch(() => {});
  }, [slug]);

  // Sync URL query params
  useEffect(() => {
    const qSearch = searchParams.get("search") || "";
    const qSub = searchParams.get("subcategory") || "All";
    setSearch(qSearch);
    setSelectedSubcategory(qSub);
  }, [searchParams]);

  // Fetch filtered products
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

  const availableColors = ["Ivory", "Gold", "Brown", "White", "Beige", "Maroon", "Emerald", "Rose"];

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
    <div className="bg-[#FAF7F2] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 pb-6 border-b border-[#E6DDD0] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <nav className="text-xs text-[#6E5D53] mb-2 flex items-center gap-2">
              <Link to="/" className="hover:text-[#B8860B]">Home</Link>
              <span>/</span>
              <span className="text-[#2C1E16] font-medium">
                {selectedCategory !== "All" ? selectedCategory : "All Fabrics"}
              </span>
            </nav>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16]">
              {selectedCategory !== "All" ? selectedCategory : "Explore Our Fabric Catalog"}
            </h1>
            <p className="text-sm text-[#6E5D53] mt-1.5 max-w-2xl">
              {activeCategoryObj?.description ||
                "All prices are listed in Pakistani Rupees (PKR) per meter. Select any fabric to choose your exact meterage."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFilters(!mobileFilters)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E6DDD0] rounded-lg text-sm font-medium text-[#2C1E16]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-4 py-2.5 bg-white border border-[#E6DDD0] rounded-lg text-sm text-[#2C1E16] focus:outline-none focus:border-[#B8860B]"
            >
              <option value="newest">Sort: Newest Arrivals</option>
              <option value="popular">Sort: Most Popular</option>
              <option value="price_asc">Price: Low to High (PKR/m)</option>
              <option value="price_desc">Price: High to Low (PKR/m)</option>
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`lg:col-span-3 space-y-6 ${
              mobileFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-lg font-semibold text-[#2C1E16]">
                  Filter Fabrics
                </h2>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs text-[#B8860B] hover:underline font-medium"
                >
                  Reset All
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search fabric..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg focus:outline-none focus:border-[#B8860B]"
                />
                <Search className="w-4 h-4 text-[#6E5D53] absolute left-3 top-2.5" />
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53] mb-2.5">
                  Fabric Category
                </h3>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedSubcategory("All");
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      selectedCategory === "All"
                        ? "bg-[#2C1E16] text-white font-medium"
                        : "text-[#2C1E16] hover:bg-[#FAF7F2]"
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
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-sm flex items-center justify-between transition-colors ${
                        selectedCategory === cat.name
                          ? "bg-[#2C1E16] text-white font-medium"
                          : "text-[#2C1E16] hover:bg-[#FAF7F2]"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs opacity-75">{cat.productCount ?? ""}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Subcategories */}
              {activeCategoryObj && activeCategoryObj.subcategories.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53] mb-2.5">
                    Fabric Type
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedSubcategory("All")}
                      className={`text-xs px-2.5 py-1 rounded-full border ${
                        selectedSubcategory === "All"
                          ? "bg-[#B8860B] text-white border-[#B8860B]"
                          : "bg-[#FAF7F2] text-[#2C1E16] border-[#E6DDD0]"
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
                            ? "bg-[#B8860B] text-white border-[#B8860B]"
                            : "bg-[#FAF7F2] text-[#2C1E16] border-[#E6DDD0]"
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold uppercase tracking-wider text-[#6E5D53]">
                    Max Price / Meter
                  </span>
                  <span className="font-bold text-[#2C1E16]">Rs. {maxPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#B8860B]"
                />
                <div className="flex justify-between text-[11px] text-[#6E5D53] mt-1">
                  <span>Rs. 500</span>
                  <span>Rs. 5,000+</span>
                </div>
              </div>

              {/* Season */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53] mb-2.5">
                  Season
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {["All", "Summer", "Winter", "All Season"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`text-xs py-1.5 px-2 rounded-lg border ${
                        season === s
                          ? "bg-[#2C1E16] text-white border-[#2C1E16]"
                          : "bg-[#FAF7F2] text-[#2C1E16] border-[#E6DDD0]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D53] mb-2.5">
                  Color Family
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {["All", ...availableColors].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`text-xs px-2.5 py-1 rounded-full border ${
                        selectedColor === c
                          ? "bg-[#2C1E16] text-white border-[#2C1E16]"
                          : "bg-[#FAF7F2] text-[#2C1E16] border-[#E6DDD0]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4 text-sm text-[#6E5D53]">
              <span>
                Showing <strong className="text-[#2C1E16]">{products.length}</strong> fabrics
              </span>
              {(selectedCategory !== "All" || search || season !== "All" || selectedColor !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#2C1E16] bg-[#EFE9DF] px-3 py-1 rounded-full"
                >
                  <X className="w-3 h-3" /> Clear active filters
                </button>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-80 bg-[#EFE9DF] rounded-xl animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E6DDD0] p-12 text-center space-y-3">
                <h3 className="font-serif-display text-2xl text-[#2C1E16]">No Fabrics Match Your Filters</h3>
                <p className="text-sm text-[#6E5D53]">
                  Try adjusting your price range, color, or category selection.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-medium"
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
