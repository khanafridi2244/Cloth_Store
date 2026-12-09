import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FolderTree,
  Settings,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  Upload,
  X,
  ExternalLink,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import { formatPKR, formatMeters } from "../utils/format";
import type { Category, Order, Product, Review, User, Banner, Offer, ContactInfo } from "../types";

type AdminTab = "overview" | "products" | "categories" | "orders" | "customers" | "site";

export const AdminDashboard: React.FC = () => {
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<AdminTab>("overview");

  // Overview
  const [stats, setStats] = useState<any>(null);

  // Products
  const [products, setProducts] = useState<Product[]>([]);
  const [productSearch, setProductSearch] = useState("");
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);

  // Categories
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newCatSubs, setNewCatSubs] = useState("");

  // Orders
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");

  // Customers
  const [customers, setCustomers] = useState<(User & { orderCount?: number; totalSpent?: number })[]>([]);
  const [selectedCustomerOrders, setSelectedCustomerOrders] = useState<{
    customer: User;
    orders: Order[];
  } | null>(null);

  // Site management
  const [banners, setBanners] = useState<Banner[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: "",
    phone: "",
    whatsapp: "",
    email: "",
    hours: "",
    googleMapsEmbedUrl: "",
  });
  const [reviews, setReviews] = useState<Review[]>([]);
  const [subscribers, setSubscribers] = useState<{ _id: string; email: string; createdAt: string }[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [siteSavedMsg, setSiteSavedMsg] = useState("");

  // Product Form State
  const [pForm, setPForm] = useState({
    name: "",
    category: "Cotton Fabrics",
    subcategory: "",
    pricePerMeter: "",
    originalPricePerMeter: "",
    stockMeters: "100",
    season: "All Season",
    fabricWidth: "54 inches (1.37 meters)",
    composition: "100% Pure Textile",
    qualityTexture: "Smooth, breathable fine weave",
    recommendedUses: "Shalwar Kameez, Dresses",
    designsPatterns: "Solid / Plain",
    description: "",
    images: [] as string[],
    imageUrlInput: "",
    colorsText: "Ivory:#F5F0E6, Dark Brown:#2C1E16",
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isSpecialOffer: false,
  });

  const loadAll = async () => {
    try {
      const [dashRes, prodRes, catRes, ordRes, custRes, siteRes] = await Promise.all([
        api.get("/admin/dashboard"),
        api.get<{ products: Product[] }>("/products?limit=100"),
        api.get<Category[]>("/categories"),
        api.get<Order[]>("/orders"),
        api.get("/admin/customers"),
        api.get("/site/admin"),
      ]);
      setStats(dashRes.data);
      setProducts(prodRes.data.products);
      setCategories(catRes.data);
      setOrders(ordRes.data);
      setCustomers(custRes.data);
      setBanners(siteRes.data.settings.banners || []);
      setOffers(siteRes.data.settings.offers || []);
      setContactInfo(siteRes.data.settings.contactInfo || {});
      setReviews(siteRes.data.reviews || []);
      setSubscribers(siteRes.data.subscribers || []);
      setMessages(siteRes.data.messages || []);
    } catch (err) {
      console.error("Failed to load admin data", err);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const openAddProduct = () => {
    setEditingProduct(null);
    setPForm({
      name: "",
      category: categories[0]?.name || "Cotton Fabrics",
      subcategory: "",
      pricePerMeter: "",
      originalPricePerMeter: "",
      stockMeters: "100",
      season: "All Season",
      fabricWidth: "54 inches (1.37 meters)",
      composition: "100% Pure Textile",
      qualityTexture: "Smooth, breathable fine weave",
      recommendedUses: "Shalwar Kameez, Dresses",
      designsPatterns: "Solid / Plain",
      description: "",
      images: [],
      imageUrlInput: "",
      colorsText: "Ivory:#F5F0E6, Dark Brown:#2C1E16",
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      isSpecialOffer: false,
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setPForm({
      name: p.name,
      category: p.category,
      subcategory: p.subcategory || "",
      pricePerMeter: String(p.pricePerMeter),
      originalPricePerMeter: p.originalPricePerMeter ? String(p.originalPricePerMeter) : "",
      stockMeters: String(p.stockMeters),
      season: p.season,
      fabricWidth: p.fabricWidth,
      composition: p.composition,
      qualityTexture: p.qualityTexture,
      recommendedUses: p.recommendedUses.join(", "),
      designsPatterns: p.designsPatterns.join(", "),
      description: p.description,
      images: p.images || [],
      imageUrlInput: "",
      colorsText: p.colors.map((c) => `${c.name}:${c.hex}`).join(", "),
      isFeatured: p.isFeatured,
      isBestSeller: p.isBestSeller,
      isNewArrival: p.isNewArrival,
      isSpecialOffer: p.isSpecialOffer,
    });
    setProductModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("images", f));
      const { data } = await api.post<{ urls: string[] }>("/products/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPForm((prev) => ({ ...prev, images: [...prev.images, ...data.urls] }));
    } catch {
      alert("Cloudinary upload failed. You can also paste an image URL below.");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedColors = pForm.colorsText
      .split(",")
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair) => {
        const [name, hex] = pair.split(":");
        return {
          name: name?.trim() || "Standard",
          hex: hex?.trim() || "#2C1E16",
          image: pForm.images[0] || "",
        };
      });

    const payload = {
      name: pForm.name,
      category: pForm.category,
      subcategory: pForm.subcategory,
      pricePerMeter: Number(pForm.pricePerMeter),
      originalPricePerMeter: pForm.originalPricePerMeter ? Number(pForm.originalPricePerMeter) : null,
      stockMeters: Number(pForm.stockMeters),
      season: pForm.season,
      fabricWidth: pForm.fabricWidth,
      composition: pForm.composition,
      qualityTexture: pForm.qualityTexture,
      recommendedUses: pForm.recommendedUses.split(",").map((s) => s.trim()).filter(Boolean),
      designsPatterns: pForm.designsPatterns.split(",").map((s) => s.trim()).filter(Boolean),
      description: pForm.description,
      images: pForm.images,
      colors: parsedColors,
      isFeatured: pForm.isFeatured,
      isBestSeller: pForm.isBestSeller,
      isNewArrival: pForm.isNewArrival,
      isSpecialOffer: pForm.isSpecialOffer,
    };

    if (editingProduct) {
      await api.put(`/products/${editingProduct._id}`, payload);
    } else {
      await api.post("/products", payload);
    }
    setProductModalOpen(false);
    await loadAll();
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Delete this fabric product permanently?")) return;
    await api.delete(`/products/${id}`);
    await loadAll();
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: newCatName,
      description: newCatDesc,
      subcategories: newCatSubs.split(",").map((s) => s.trim()).filter(Boolean),
    };
    if (editingCategoryId) {
      await api.put(`/categories/${editingCategoryId}`, payload);
      setEditingCategoryId(null);
    } else {
      await api.post("/categories", payload);
    }
    setNewCatName("");
    setNewCatDesc("");
    setNewCatSubs("");
    await loadAll();
  };

  const startEditCategory = (cat: Category) => {
    setEditingCategoryId(cat._id);
    setNewCatName(cat.name);
    setNewCatDesc(cat.description);
    setNewCatSubs(cat.subcategories.map((s) => s.name).join(", "));
  };

  const handleToggleFeatured = async (p: Product) => {
    await api.put(`/products/${p._id}`, { isFeatured: !p.isFeatured });
    await loadAll();
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm("Delete this category?")) return;
    await api.delete(`/categories/${id}`);
    await loadAll();
  };

  const handleOrderStatus = async (orderId: string, status: string) => {
    await api.put(`/orders/${orderId}/status`, { status });
    await loadAll();
  };

  const handleInspectCustomer = async (customerId: string) => {
    const { data } = await api.get(`/admin/customers/${customerId}/orders`);
    setSelectedCustomerOrders(data);
  };

  const handleToggleCustomer = async (customerId: string) => {
    await api.patch(`/admin/customers/${customerId}/toggle`);
    await loadAll();
  };

  const handleSaveSiteSettings = async () => {
    await api.put("/site/admin/settings", { banners, offers, contactInfo });
    setSiteSavedMsg("Storefront settings saved and published!");
    setTimeout(() => setSiteSavedMsg(""), 3000);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders =
    orderStatusFilter === "All"
      ? orders
      : orders.filter((o) => o.status === orderStatusFilter);

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#2C1E16] text-[#FAF7F2] p-5 flex flex-col justify-between shrink-0">
        <div>
          <div className="pb-6 mb-6 border-b border-[#4A3528]">
            <h1 className="font-serif-display text-xl font-semibold text-white">
              Brother Fabrics
            </h1>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
              Owner Dashboard
            </p>
          </div>

          <nav className="space-y-1.5 text-sm">
            {[
              { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
              { id: "products", label: "Products & Stock", icon: Package },
              { id: "categories", label: "Categories", icon: FolderTree },
              { id: "orders", label: "Orders", icon: ShoppingCart },
              { id: "customers", label: "Customers", icon: Users },
              { id: "site", label: "Banners, Offers & Reviews", icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-colors ${
                  tab === item.id
                    ? "bg-[#B8860B] text-white font-semibold"
                    : "text-[#D6C8B8] hover:bg-[#3D2B1F]"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-[#4A3528] space-y-2 text-sm">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-[#D6C8B8] hover:bg-[#3D2B1F]"
          >
            <ExternalLink className="w-4 h-4" /> View Live Store
          </Link>
          <button
            type="button"
            onClick={() => {
              logoutAdmin();
              navigate("/admin/login");
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-300 hover:bg-[#3D2B1F]"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
        {/* OVERVIEW TAB */}
        {tab === "overview" && stats && (
          <div className="space-y-8">
            <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
              Business Overview
            </h2>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {[
                { label: "Total Revenue", value: formatPKR(stats.kpis.totalRevenue) },
                { label: "Total Orders", value: stats.kpis.totalOrders },
                { label: "Registered Customers", value: stats.kpis.totalCustomers },
                { label: "Active Fabric Products", value: stats.kpis.totalProducts },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-1"
                >
                  <p className="text-xs uppercase tracking-wider text-[#6E5D53] font-semibold">
                    {kpi.label}
                  </p>
                  <p className="font-serif-display text-2xl font-bold text-[#2C1E16]">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-xl border border-[#E6DDD0] p-5">
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16] mb-4">
                  Monthly Revenue (PKR)
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats.salesChart}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#EFE9DF" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(val: any) => formatPKR(Number(val))} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#B8860B"
                        fill="#EFE9DF"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-xl border border-[#E6DDD0] p-5">
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16] mb-4">
                  Fabrics by Category
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.categoryBreakdown}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#EFE9DF" />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="products" fill="#2C1E16" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Low Stock & Recent Orders */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-4">
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16] flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#B8860B]" />
                  Low-Stock Fabrics (&le; 25m)
                </h3>
                {stats.lowStockProducts.length === 0 ? (
                  <p className="text-sm text-[#6E5D53]">All fabrics are well stocked.</p>
                ) : (
                  <div className="divide-y divide-[#FAF7F2]">
                    {stats.lowStockProducts.map((p: Product) => (
                      <div key={p._id} className="py-2.5 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-semibold text-[#2C1E16]">{p.name}</p>
                          <p className="text-xs text-[#6E5D53]">{p.category}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
                          {p.stockMeters}m left
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-4">
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16]">
                  Recent Orders
                </h3>
                <div className="divide-y divide-[#FAF7F2]">
                  {stats.recentOrders.map((o: Order) => (
                    <div key={o._id} className="py-2.5 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-mono font-bold text-[#2C1E16]">{o.orderNumber}</p>
                        <p className="text-xs text-[#6E5D53]">{o.shippingAddress.fullName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-[#2C1E16]">{formatPKR(o.totalAmount)}</p>
                        <span className="text-[11px] text-[#B8860B] font-semibold">{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
                Fabric Inventory ({products.length})
              </h2>
              <button
                type="button"
                onClick={openAddProduct}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold hover:bg-[#4A3528]"
              >
                <Plus className="w-4 h-4" /> Add New Fabric
              </button>
            </div>

            <input
              type="text"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              placeholder="Search fabrics by name or category..."
              className="w-full max-w-md px-4 py-2.5 text-sm bg-white border border-[#E6DDD0] rounded-lg"
            />

            <div className="p-3.5 rounded-xl bg-[#EFE9DF] border border-[#DFD2BE] text-xs text-[#2C1E16]">
              <strong>Automatic Merchandising:</strong> Toggle <em>Featured</em> below to curate
              Homepage Featured Fabrics. <strong>Best Sellers</strong> are automatically ranked by
              actual order sales, and <strong>New Arrivals</strong> are automatically sorted by
              creation date.
            </div>

            <div className="bg-white rounded-xl border border-[#E6DDD0] overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#FAF7F2] text-xs uppercase text-[#6E5D53] border-b border-[#E6DDD0]">
                  <tr>
                    <th className="py-3 px-4">Fabric</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price / Meter</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Featured</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF7F2]">
                  {filteredProducts.map((p) => (
                    <tr key={p._id} className="hover:bg-[#FAF7F2]/60">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={p.images?.[0] || ""}
                          alt={p.name}
                          className="w-11 h-11 rounded-lg object-cover bg-[#EFE9DF]"
                        />
                        <div>
                          <p className="font-semibold text-[#2C1E16]">{p.name}</p>
                          <p className="text-xs text-[#6E5D53]">{p.subcategory}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#6E5D53]">{p.category}</td>
                      <td className="py-3 px-4 font-semibold text-[#2C1E16]">
                        {formatPKR(p.pricePerMeter)}/m
                        {p.discountPercent ? (
                          <span className="ml-2 text-xs text-[#B8860B]">-{p.discountPercent}%</span>
                        ) : null}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            p.stockMeters <= 25
                              ? "bg-amber-50 text-amber-800"
                              : "bg-emerald-50 text-emerald-800"
                          }`}
                        >
                          {p.stockMeters}m
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(p)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                            p.isFeatured
                              ? "bg-[#B8860B] text-white border-[#B8860B]"
                              : "bg-[#FAF7F2] text-[#6E5D53] border-[#E6DDD0] hover:border-[#B8860B]"
                          }`}
                        >
                          {p.isFeatured ? "Featured" : "Standard"}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="p-2 text-[#2C1E16] hover:text-[#B8860B]"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p._id)}
                          className="p-2 text-[#6E5D53] hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === "categories" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
                Fabric Categories
              </h2>
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="bg-white rounded-xl border border-[#E6DDD0] p-5 flex justify-between items-start gap-4"
                >
                  <div>
                    <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16]">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#6E5D53] mt-1">{cat.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cat.subcategories.map((s) => (
                        <span
                          key={s.slug}
                          className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#E6DDD0]"
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditCategory(cat)}
                      className="p-2 text-[#2C1E16] hover:text-[#B8860B]"
                      title="Edit Category"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat._id)}
                      className="p-2 text-[#6E5D53] hover:text-red-600"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6DDD0] p-6 h-fit">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                  {editingCategoryId ? "Edit Category & Subcategories" : "Add New Category"}
                </h3>
                {editingCategoryId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategoryId(null);
                      setNewCatName("");
                      setNewCatDesc("");
                      setNewCatSubs("");
                    }}
                    className="text-xs text-[#B8860B]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
              <form onSubmit={handleCreateCategory} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Category Name (e.g. Cotton)"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <textarea
                  rows={3}
                  placeholder="Description"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Subcategories (comma separated)"
                  value={newCatSubs}
                  onChange={(e) => setNewCatSubs(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
                >
                  {editingCategoryId ? "Update Category" : "Create Category"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === "orders" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
                Order Management ({orders.length})
              </h2>
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="px-4 py-2 bg-white border border-[#E6DDD0] rounded-lg text-sm"
              >
                {["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Returned"].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <div
                  key={ord._id}
                  className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#FAF7F2]">
                    <div>
                      <span className="font-mono font-bold text-[#2C1E16]">{ord.orderNumber}</span>
                      <span className="text-xs text-[#6E5D53] ml-3">
                        {new Date(ord.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={ord.status}
                        onChange={(e) => handleOrderStatus(ord._id, e.target.value)}
                        className="px-3 py-1.5 text-xs font-semibold bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                      >
                        {["Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Returned"].map(
                          (s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-[#2C1E16]">
                        {ord.shippingAddress.fullName} &bull; {ord.shippingAddress.phone}
                      </p>
                      <p className="text-xs text-[#6E5D53]">
                        {ord.shippingAddress.street}, {ord.shippingAddress.city},{" "}
                        {ord.shippingAddress.province}
                      </p>
                      <p className="text-xs text-[#6E5D53] mt-1">Email: {ord.customerEmail}</p>
                    </div>
                    <div className="space-y-1">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-xs">
                          <span>
                            {item.name} ({item.color}) &times; {formatMeters(item.meters)}
                          </span>
                          <span className="font-semibold">{formatPKR(item.lineTotal)}</span>
                        </div>
                      ))}
                      <div className="pt-1 border-t border-[#FAF7F2] flex justify-between font-bold text-[#2C1E16]">
                        <span>Total ({ord.paymentMethod})</span>
                        <span>{formatPKR(ord.totalAmount)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {tab === "customers" && (
          <div className="space-y-6">
            <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
              Registered Customers ({customers.length})
            </h2>

            <div className="bg-white rounded-xl border border-[#E6DDD0] overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#FAF7F2] text-xs uppercase text-[#6E5D53] border-b border-[#E6DDD0]">
                  <tr>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Orders</th>
                    <th className="py-3 px-4">Total Spent</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF7F2]">
                  {customers.map((c) => (
                    <tr key={c._id}>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#2C1E16]">{c.name}</p>
                        <p className="text-xs text-[#6E5D53]">{c.email}</p>
                      </td>
                      <td className="py-3 px-4 text-[#6E5D53]">{c.phone || "—"}</td>
                      <td className="py-3 px-4">{c.orderCount || 0}</td>
                      <td className="py-3 px-4 font-semibold">{formatPKR(c.totalSpent || 0)}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            c.isActive !== false
                              ? "bg-emerald-50 text-emerald-800"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {c.isActive !== false ? "Active" : "Suspended"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleInspectCustomer(c._id)}
                          className="text-xs font-semibold text-[#B8860B] hover:underline"
                        >
                          View Orders
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleCustomer(c._id)}
                          className="text-xs font-semibold text-[#2C1E16] hover:underline"
                        >
                          {c.isActive !== false ? "Suspend" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedCustomerOrders && (
              <div className="bg-white rounded-xl border border-[#E6DDD0] p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                    Order History: {selectedCustomerOrders.customer.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedCustomerOrders(null)}
                    className="text-xs text-[#6E5D53]"
                  >
                    Close
                  </button>
                </div>
                {selectedCustomerOrders.orders.length === 0 ? (
                  <p className="text-sm text-[#6E5D53]">No orders placed yet.</p>
                ) : (
                  selectedCustomerOrders.orders.map((o) => (
                    <div key={o._id} className="flex justify-between text-sm py-2 border-b border-[#FAF7F2]">
                      <span className="font-mono font-bold">{o.orderNumber}</span>
                      <span>{o.status}</span>
                      <span className="font-semibold">{formatPKR(o.totalAmount)}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* STOREFRONT & MARKETING TAB */}
        {tab === "site" && (
          <div className="space-y-8 max-w-5xl">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
                Storefront, Banners, Offers &amp; Reviews
              </h2>
              <button
                type="button"
                onClick={handleSaveSiteSettings}
                className="px-6 py-2.5 rounded-full bg-[#B8860B] text-white text-sm font-semibold"
              >
                Publish Storefront Changes
              </button>
            </div>

            {siteSavedMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                {siteSavedMsg}
              </div>
            )}

            {/* Contact Info */}
            <div className="bg-white rounded-xl border border-[#E6DDD0] p-6 space-y-4">
              <h3 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                Store Contact Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Address"
                  value={contactInfo.address}
                  onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                  className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Phone"
                  value={contactInfo.phone}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="text"
                  placeholder="WhatsApp"
                  value={contactInfo.whatsapp}
                  onChange={(e) => setContactInfo({ ...contactInfo, whatsapp: e.target.value })}
                  className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>
            </div>

            {/* Banners */}
            <div className="bg-white rounded-xl border border-[#E6DDD0] p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                  Homepage Hero Banners
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setBanners([
                      ...banners,
                      {
                        title: "New Seasonal Collection",
                        subtitle: "Crafted on Pakistani looms.",
                        badge: "Featured",
                        ctaText: "Shop Now",
                        ctaLink: "/shop",
                        image:
                          "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80",
                        isActive: true,
                      },
                    ])
                  }
                  className="text-xs font-semibold text-[#B8860B]"
                >
                  + Add Banner
                </button>
              </div>
              {banners.map((b, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] space-y-2">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) => {
                        const copy = [...banners];
                        copy[idx].title = e.target.value;
                        setBanners(copy);
                      }}
                      placeholder="Banner Title"
                      className="px-3 py-2 text-sm bg-white border border-[#E6DDD0] rounded-lg"
                    />
                    <input
                      type="text"
                      value={b.image}
                      onChange={(e) => {
                        const copy = [...banners];
                        copy[idx].image = e.target.value;
                        setBanners(copy);
                      }}
                      placeholder="Image URL"
                      className="px-3 py-2 text-sm bg-white border border-[#E6DDD0] rounded-lg"
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={b.isActive}
                        onChange={(e) => {
                          const copy = [...banners];
                          copy[idx].isActive = e.target.checked;
                          setBanners(copy);
                        }}
                      />
                      Active on Homepage
                    </label>
                    <button
                      type="button"
                      onClick={() => setBanners(banners.filter((_, i) => i !== idx))}
                      className="text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Reviews & Newsletter & Messages */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-3">
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16]">
                  Customer Reviews ({reviews.length})
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {reviews.map((r) => (
                    <div key={r._id} className="p-3 rounded-lg bg-[#FAF7F2] text-xs space-y-1">
                      <div className="flex justify-between font-semibold">
                        <span>{r.userName} ({r.rating}★)</span>
                        <div className="space-x-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await api.patch(`/site/admin/reviews/${r._id}`);
                              loadAll();
                            }}
                            className="text-[#B8860B]"
                          >
                            {r.isApproved ? "Hide" : "Approve"}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await api.delete(`/site/admin/reviews/${r._id}`);
                              loadAll();
                            }}
                            className="text-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="text-[#6E5D53]">{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-3">
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16]">
                  Newsletter Subscribers ({subscribers.length}) &amp; Inquiries ({messages.length})
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
                  {subscribers.map((s) => (
                    <div key={s._id} className="flex justify-between items-center p-2 bg-[#FAF7F2] rounded">
                      <span>{s.email}</span>
                      <button
                        type="button"
                        onClick={async () => {
                          await api.delete(`/site/admin/newsletter/${s._id}`);
                          loadAll();
                        }}
                        className="text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  {messages.map((m) => (
                    <div key={m._id} className="p-2 bg-[#EFE9DF] rounded">
                      <p className="font-semibold">{m.name} ({m.email})</p>
                      <p className="text-[#6E5D53]">{m.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-display text-2xl font-semibold text-[#2C1E16]">
                {editingProduct ? "Edit Fabric Product" : "Add New Fabric"}
              </h3>
              <button type="button" onClick={() => setProductModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Fabric Name *</label>
                  <input
                    type="text"
                    required
                    value={pForm.name}
                    onChange={(e) => setPForm({ ...pForm, name: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Category *</label>
                  <select
                    value={pForm.category}
                    onChange={(e) => setPForm({ ...pForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Subcategory</label>
                  <input
                    type="text"
                    placeholder="e.g. Premium Cotton"
                    value={pForm.subcategory}
                    onChange={(e) => setPForm({ ...pForm, subcategory: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Price / Meter (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={pForm.pricePerMeter}
                    onChange={(e) => setPForm({ ...pForm, pricePerMeter: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Original Price (Optional)</label>
                  <input
                    type="number"
                    value={pForm.originalPricePerMeter}
                    onChange={(e) => setPForm({ ...pForm, originalPricePerMeter: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Stock (Meters) *</label>
                  <input
                    type="number"
                    required
                    value={pForm.stockMeters}
                    onChange={(e) => setPForm({ ...pForm, stockMeters: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Season</label>
                  <select
                    value={pForm.season}
                    onChange={(e) => setPForm({ ...pForm, season: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  >
                    <option value="All Season">All Season</option>
                    <option value="Summer">Summer</option>
                    <option value="Winter">Winter</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Fabric Width</label>
                  <input
                    type="text"
                    value={pForm.fabricWidth}
                    onChange={(e) => setPForm({ ...pForm, fabricWidth: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Composition</label>
                  <input
                    type="text"
                    value={pForm.composition}
                    onChange={(e) => setPForm({ ...pForm, composition: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Colors (Name:#Hex, ...)</label>
                  <input
                    type="text"
                    value={pForm.colorsText}
                    onChange={(e) => setPForm({ ...pForm, colorsText: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={pForm.description}
                  onChange={(e) => setPForm({ ...pForm, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>

              {/* Images */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#6E5D53] block">Product Images</label>
                <div className="flex flex-wrap gap-2 items-center">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EFE9DF] text-[#2C1E16] text-xs font-semibold cursor-pointer">
                    <Upload className="w-4 h-4" />
                    {uploading ? "Uploading..." : "Upload to Cloudinary"}
                    <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <input
                    type="url"
                    placeholder="Or paste image URL & click Add"
                    value={pForm.imageUrlInput}
                    onChange={(e) => setPForm({ ...pForm, imageUrlInput: e.target.value })}
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (pForm.imageUrlInput.trim()) {
                        setPForm({
                          ...pForm,
                          images: [...pForm.images, pForm.imageUrlInput.trim()],
                          imageUrlInput: "",
                        });
                      }
                    }}
                    className="px-3 py-2 rounded-lg bg-[#2C1E16] text-white text-xs"
                  >
                    Add URL
                  </button>
                </div>

                {pForm.images.length > 0 && (
                  <div className="flex gap-2 flex-wrap pt-2">
                    {pForm.images.map((img, i) => (
                      <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-[#E6DDD0]">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setPForm({ ...pForm, images: pForm.images.filter((_, idx) => idx !== i) })
                          }
                          className="absolute top-0.5 right-0.5 bg-black/60 text-white rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-xs">
                <label className="flex items-center gap-1.5 font-medium">
                  <input
                    type="checkbox"
                    checked={pForm.isFeatured}
                    onChange={(e) => setPForm({ ...pForm, isFeatured: e.target.checked })}
                  />
                  Featured on Homepage
                </label>
                <label className="flex items-center gap-1.5 font-medium">
                  <input
                    type="checkbox"
                    checked={pForm.isSpecialOffer}
                    onChange={(e) => setPForm({ ...pForm, isSpecialOffer: e.target.checked })}
                  />
                  Special Offer
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#E6DDD0] text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
                >
                  {editingProduct ? "Update Fabric" : "Save Fabric"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
