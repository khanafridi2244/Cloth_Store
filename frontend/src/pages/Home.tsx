import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Ruler,
  ShieldCheck,
  Truck,
  Star,
  Sparkles,
  CheckCircle2,
  Tag,
} from "lucide-react";
import api from "../api/client";
import type { Category, Product, SiteData } from "../types";
import ProductCard from "../components/ProductCard";

export const Home: React.FC = () => {
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    const loadHome = async () => {
      try {
        const [siteRes, catRes, featRes, bestRes, newRes] = await Promise.all([
          api.get<SiteData>("/site"),
          api.get<Category[]>("/categories"),
          api.get<{ products: Product[] }>("/products?featured=true&limit=4"),
          api.get<{ products: Product[] }>("/products?bestSeller=true&limit=4"),
          api.get<{ products: Product[] }>("/products?newArrival=true&limit=4"),
        ]);
        setSiteData(siteRes.data);
        setCategories(catRes.data);
        setFeatured(featRes.data.products);
        setBestSellers(bestRes.data.products);
        setNewArrivals(newRes.data.products);
      } catch (err) {
        console.error("Failed to load homepage data", err);
      } finally {
        setLoading(false);
      }
    };
    loadHome();
  }, []);

  const banners =
    siteData?.banners && siteData.banners.length > 0
      ? siteData.banners
      : [
          {
            title: "Heirloom Weaves, Tailored By The Meter",
            subtitle:
              "Explore mercerized Egyptian cottons, hand-loomed khaddar, and pure Banarsi silks—cut to your exact meterage and delivered across Pakistan.",
            badge: "Signature Collection 2026",
            ctaText: "Explore Fabrics",
            ctaLink: "/shop",
            image:
              "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=85",
            isActive: true,
          },
        ];

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterMsg(null);
    try {
      const { data } = await api.post("/site/newsletter", { email: newsletterEmail });
      setNewsletterMsg({ type: "ok", text: data.message });
      setNewsletterEmail("");
    } catch (err: any) {
      setNewsletterMsg({
        type: "err",
        text: err.response?.data?.message || "Subscription failed. Please try again.",
      });
    }
  };

  const currentBanner = banners[activeSlide] || banners[0];

  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero Section */}
      <section className="relative bg-[#2C1E16] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 min-h-[540px]">
          <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-14 lg:py-20 z-10">
            <span className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#3D2B1F] border border-[#B8860B]/40 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              {currentBanner.badge}
            </span>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] text-[#FAF7F2]">
              {currentBanner.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#D6C8B8] leading-relaxed max-w-xl">
              {currentBanner.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={currentBanner.ctaLink || "/shop"}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B8860B] hover:bg-[#C59B27] text-white font-semibold text-sm transition-colors"
              >
                {currentBanner.ctaText || "Shop Fabrics"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/category/silk-fabrics"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D6C8B8]/40 hover:border-[#D4AF37] text-[#FAF7F2] font-medium text-sm transition-colors"
              >
                Bridal &amp; Silk Edit
              </Link>
            </div>

            {banners.length > 1 && (
              <div className="flex items-center gap-2 mt-10">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeSlide ? "w-8 bg-[#D4AF37]" : "w-3 bg-[#6E5D53]"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-full">
            <img
              src={currentBanner.image}
              alt={currentBanner.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2C1E16] via-[#2C1E16]/30 to-transparent lg:via-transparent" />
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
              Curated By Weave
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-1">
              Popular Fabric Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C1E16] hover:text-[#B8860B]"
          >
            View Full Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/category/${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden bg-white border border-[#E6DDD0] hover:border-[#B8860B]/60 hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EFE9DF]">
                <img
                  src={
                    cat.image ||
                    "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80"
                  }
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-display text-xl font-semibold text-[#2C1E16] group-hover:text-[#B8860B] transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#EFE9DF] text-[#2C1E16] font-medium">
                    {cat.productCount ?? cat.subcategories.length} Fabrics
                  </span>
                </div>
                <p className="text-sm text-[#6E5D53] mt-2 line-clamp-2">{cat.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.subcategories.slice(0, 3).map((sub) => (
                    <span
                      key={sub.slug}
                      className="text-[11px] px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E6DDD0] text-[#6E5D53]"
                    >
                      {sub.name}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="bg-white border-y border-[#E6DDD0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
                House Favorites
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-1">
                Featured Fabric Collections
              </h2>
            </div>
            <Link
              to="/shop?featured=true"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C1E16] hover:text-[#B8860B]"
            >
              Explore Featured <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-80 rounded-xl bg-[#EFE9DF] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Special Discounts & Promotional Offers */}
      {siteData?.offers && siteData.offers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-2 gap-6">
            {siteData.offers.map((offer, idx) => (
              <div
                key={offer._id || idx}
                className={`rounded-2xl p-8 border flex flex-col justify-between ${
                  idx % 2 === 0
                    ? "bg-[#2C1E16] text-[#FAF7F2] border-[#4A3528]"
                    : "bg-[#EFE9DF] text-[#2C1E16] border-[#D6C8B8]"
                }`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#B8860B] text-white mb-4">
                    <Tag className="w-3.5 h-3.5" />
                    {offer.badge} &bull; {offer.discountText}
                  </span>
                  <h3 className="font-serif-display text-2xl font-semibold">{offer.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      idx % 2 === 0 ? "text-[#D6C8B8]" : "text-[#6E5D53]"
                    }`}
                  >
                    {offer.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
                  {offer.code && (
                    <span className="text-xs font-mono px-3 py-1.5 rounded border border-dashed border-[#B8860B] text-[#B8860B] bg-white/10">
                      CODE: {offer.code}
                    </span>
                  )}
                  <Link
                    to={offer.link || "/shop"}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                      idx % 2 === 0 ? "text-[#D4AF37]" : "text-[#2C1E16]"
                    } hover:underline`}
                  >
                    Shop Offer <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Best-Selling Fabrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
              Most Loved Across Pakistan
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-1">
              Best-Selling Fabrics
            </h2>
          </div>
          <Link
            to="/shop?sort=popular"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C1E16] hover:text-[#B8860B]"
          >
            View All Best Sellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-white border-y border-[#E6DDD0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
                Fresh Off The Loom
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-1">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?newArrival=true"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C1E16] hover:text-[#B8860B]"
            >
              See What&apos;s New <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#EFE9DF] py-16 border-b border-[#E6DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
              The Zari &amp; Loom Standard
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-1">
              Why Discerning Tailors &amp; Families Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Mill-Direct Authenticity",
                desc: "Every bolt is sourced directly from trusted Faisalabad, Karachi, and Banarsi weavers with guaranteed thread counts.",
              },
              {
                icon: Ruler,
                title: "Cut To Exact Meterage",
                desc: "Order from 1 meter up to full thaan rolls with transparent per-meter pricing in Pakistani Rupees.",
              },
              {
                icon: Truck,
                title: "Nationwide Cash on Delivery",
                desc: "Fast, insured parcel dispatch to 120+ Pakistani cities with Cash on Delivery and real-time tracking.",
              },
              {
                icon: ShieldCheck,
                title: "Colorfast & Quality Checked",
                desc: "Each fabric cut undergoes hand-inspection for weave consistency, width accuracy, and dye fastness.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border border-[#E6DDD0] space-y-3"
              >
                <div className="w-11 h-11 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] flex items-center justify-center text-[#B8860B]">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-lg font-semibold text-[#2C1E16]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews & Testimonials */}
      {siteData?.testimonials && siteData.testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
              Verified Patron Reviews
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-1">
              Trusted Across Pakistan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteData.testimonials.slice(0, 3).map((rev) => (
              <div
                key={rev._id}
                className="bg-white rounded-xl p-6 border border-[#E6DDD0] flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B8860B] mb-3">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B8860B]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#2C1E16] leading-relaxed italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#FAF7F2] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#2C1E16]">
                    {rev.userName} &bull; {rev.city || "Pakistan"}
                  </span>
                  {typeof rev.product === "object" && rev.product?.slug && (
                    <Link
                      to={`/product/${rev.product.slug}`}
                      className="text-[#B8860B] hover:underline font-medium"
                    >
                      {rev.product.name}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="bg-[#2C1E16] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
            The Textile Journal
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold">
            Receive Early Access To Seasonal Launches
          </h2>
          <p className="text-sm text-[#D6C8B8]">
            Join 12,000+ patrons for first-look invitations to summer lawn drops, winter khaddar
            weaves, and exclusive member pricing.
          </p>

          <form
            onSubmit={handleNewsletter}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 rounded-full bg-[#3D2B1F] border border-[#6E5D53] text-white placeholder-[#B9A896] text-sm focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#B8860B] hover:bg-[#C59B27] text-white font-semibold text-sm transition-colors"
            >
              Subscribe
            </button>
          </form>

          {newsletterMsg && (
            <p
              className={`text-sm flex items-center justify-center gap-1.5 ${
                newsletterMsg.type === "ok" ? "text-[#D4AF37]" : "text-red-300"
              }`}
            >
              {newsletterMsg.type === "ok" && <CheckCircle2 className="w-4 h-4" />}
              {newsletterMsg.text}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
