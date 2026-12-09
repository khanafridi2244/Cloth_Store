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
  Scissors,
} from "lucide-react";
import api from "../api/client";
import type { Category, Product, SiteData } from "../types";
import ProductCard from "../components/ProductCard";

const DRAPE_GUIDES = [
  {
    id: "crisp",
    label: "Crisp & Tailored",
    fabrics: "Egyptian Cotton, Premium Cotton, Linen, Jacquard, Denim",
    meterage: "4.5m – 5m for Shalwar Kameez • 2.5m for Shirt",
    desc: "Structured, breathable weaves with natural body—engineered for sharp collars, executive kurtas, and summer suiting.",
    link: "/category/cotton-fabrics",
    image: "/images/fabrics/cotton-ivory.jpg",
  },
  {
    id: "airy",
    label: "Airy & Sheer",
    fabrics: "Printed Lawn, Embroidered Lawn, Pure Chiffon, Organza, Georgette",
    meterage: "3m for Kameez • 2.5m for Dupatta",
    desc: "Featherlight, cool-touch summer lawns and translucent chiffon drapes that move effortlessly in warm Pakistani weather.",
    link: "/category/lawn-fabrics",
    image: "/images/fabrics/lawn-printed.jpg",
  },
  {
    id: "lustrous",
    label: "Lustrous & Festive",
    fabrics: "Raw Silk, Banarsi Silk, Pure Silk, Korean Silk",
    meterage: "4m for Formal Suit • 2.5m for Bridal Dupatta",
    desc: "Rich mulberry silk and metallic zari brocades curated for weddings, formal evenings, and heirloom trousseaus.",
    link: "/category/silk-fabrics",
    image: "/images/fabrics/raw-silk.jpg",
  },
  {
    id: "plush",
    label: "Warm & Plush",
    fabrics: "Cotton Khaddar, Marina Winter Fabric, Micro-Silk Velvet",
    meterage: "4.5m for Winter Suit • 2.5m for Shawl",
    desc: "Hand-spun winter khaddar, brushed marina, and dense 9000-grade velvet designed to retain warmth with refined drape.",
    link: "/category/khaddar-winter-fabrics",
    image: "/images/fabrics/khaddar.jpg",
  },
];

export const Home: React.FC = () => {
  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [activeDrape, setActiveDrape] = useState(0);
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

  const heroBanner = siteData?.banners?.[0];
  const currentDrape = DRAPE_GUIDES[activeDrape];

  return (
    <div className="atelier-surface">
      {/* 1. Asymmetric Luminous Atelier Hero */}
      <section className="relative overflow-hidden border-b border-[#E5DAC9] bg-gradient-to-b from-[#FBF9F5] to-[#F6F1E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5DAC9] text-[#B58938] text-[11px] font-semibold uppercase tracking-[0.22em]">
                <Sparkles className="w-3.5 h-3.5" />
                {heroBanner?.badge || "Atelier Collection 2026"}
              </div>

              <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-[64px] font-semibold text-[#382920] leading-[1.06]">
                Heirloom Weaves,{" "}
                <span className="italic font-normal text-[#B58938]">Cut By The Meter</span>
              </h1>

              <p className="text-base sm:text-lg text-[#5C493C] leading-relaxed max-w-xl">
                {heroBanner?.subtitle ||
                  "Explore mercerized Egyptian cottons, 90x88 summer lawn, hand-spun khaddar, and pure Banarsi silks—measured precisely from the bolt and delivered across Pakistan."}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={heroBanner?.ctaLink || "/shop"}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#382920] hover:bg-[#5C493C] text-[#FBF9F5] text-sm font-semibold transition-colors"
                >
                  {heroBanner?.ctaText || "Explore All Fabrics"}
                  <ArrowRight className="w-4 h-4 text-[#C9A45C]" />
                </Link>
                <Link
                  to="/category/silk-fabrics"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#DFD2BE] hover:border-[#B58938] text-[#382920] text-sm font-semibold transition-colors"
                >
                  Bridal &amp; Silk Edit
                </Link>
              </div>

              {/* Quick Weave Pills */}
              <div className="pt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#7D6A5B] font-medium mr-1">Popular Weaves:</span>
                {["Cotton", "Lawn", "Silk", "Chiffon", "Khaddar", "Velvet", "Linen", "Organza"].map(
                  (w) => (
                    <Link
                      key={w}
                      to={`/shop?search=${encodeURIComponent(w)}`}
                      className="px-3 py-1 rounded-full bg-white/80 border border-[#E5DAC9] text-[#5C493C] hover:border-[#B58938] hover:text-[#382920] transition-colors"
                    >
                      {w}
                    </Link>
                  )
                )}
              </div>
            </div>

            {/* Framed Arched Textile Collage */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8">
                  <div className="rounded-t-[160px] rounded-b-2xl overflow-hidden border-4 border-white shadow-xl bg-[#EDE4D5] aspect-[4/5]">
                    <img
                      src={heroBanner?.image || "/images/fabrics/cotton-ivory.jpg"}
                      alt="Mercerized Egyptian Cotton & Atelier Weaves"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-4 space-y-4">
                  <div className="rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-[#EDE4D5] aspect-square">
                    <img
                      src="/images/fabrics/raw-silk.jpg"
                      alt="Pure Raw Silk"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-[#EDE4D5] aspect-[4/5]">
                    <img
                      src="/images/fabrics/lawn-printed.jpg"
                      alt="Printed Summer Lawn"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Swatch Dossier Card */}
              <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-4 left-4 bg-white/95 backdrop-blur-md border border-[#E5DAC9] rounded-2xl p-4 shadow-lg max-w-xs">
                <div className="w-10 h-10 rounded-full bg-[#F6F1E7] border border-[#C9A45C] flex items-center justify-center text-[#B58938] shrink-0">
                  <Scissors className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-serif-display text-base font-semibold text-[#382920]">
                    Starting Rs. 850 / meter
                  </p>
                  <p className="text-[11px] text-[#7D6A5B]">
                    Custom cuts from 1m &bull; 100% Authentic Weaves
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scrolling Loom Ticker */}
      <div className="bg-[#F2ECE1] border-b border-[#E5DAC9] py-3 overflow-hidden">
        <div className="animate-loom-scroll flex items-center gap-8 text-xs uppercase tracking-[0.24em] text-[#5C493C] font-semibold">
          {[...Array(2)].map((_, rep) => (
            <React.Fragment key={rep}>
              <span>Giza Egyptian Cotton</span>
              <span className="text-[#B58938]">&diams;</span>
              <span>90&times;88 Summer Lawn</span>
              <span className="text-[#B58938]">&diams;</span>
              <span>Pure Mulberry Raw Silk</span>
              <span className="text-[#B58938]">&diams;</span>
              <span>Zari Banarsi Brocade</span>
              <span className="text-[#B58938]">&diams;</span>
              <span>Hand-Spun Winter Khaddar</span>
              <span className="text-[#B58938]">&diams;</span>
              <span>9000 Micro-Silk Velvet</span>
              <span className="text-[#B58938]">&diams;</span>
              <span>Pure Flax Linen &amp; Organza</span>
              <span className="text-[#B58938]">&diams;</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 3. Curated Weave Chapters (6 Categories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
              The Swatch Archive
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
              Explore By Fabric Chapter
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#382920] hover:text-[#B58938]"
          >
            Browse Full Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={cat._id}
              to={`/category/${cat.slug}`}
              className="group atelier-card rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="p-3 pb-0">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#F2ECE1]">
                  <img
                    src={cat.image || "/images/fabrics/cotton-ivory.jpg"}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FBF9F5]/95 border border-[#E5DAC9] text-[10px] font-bold uppercase tracking-widest text-[#382920]">
                    0{idx + 1}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif-display text-2xl font-semibold text-[#382920] group-hover:text-[#B58938] transition-colors">
                      {cat.name}
                    </h3>
                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#F6F1E7] text-[#5C493C] font-semibold">
                      {cat.productCount ?? cat.subcategories.length} Fabrics
                    </span>
                  </div>
                  <p className="text-sm text-[#7D6A5B] mt-2 line-clamp-2">{cat.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F2ECE1] flex flex-wrap gap-1.5">
                  {cat.subcategories.slice(0, 4).map((sub) => (
                    <span
                      key={sub.slug}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FBF9F5] border border-[#E5DAC9] text-[#5C493C]"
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

      {/* 4. Interactive "Choose Your Drape" Atelier Guide */}
      <section className="bg-[#F6F1E7] border-y border-[#E5DAC9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
              Tailor&apos;s Drape &amp; Meterage Guide
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
              Select By Hand-Feel &amp; Silhouette
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {DRAPE_GUIDES.map((g, idx) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveDrape(idx)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeDrape === idx
                    ? "bg-[#382920] text-[#FBF9F5] shadow-sm"
                    : "bg-white border border-[#E5DAC9] text-[#5C493C] hover:border-[#B58938]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-[#E5DAC9] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DAC9]">
                <img
                  src={currentDrape.image}
                  alt={currentDrape.label}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#B58938] font-semibold">
                {currentDrape.label}
              </span>
              <h3 className="font-serif-display text-3xl font-semibold text-[#382920]">
                {currentDrape.fabrics}
              </h3>
              <p className="text-sm sm:text-base text-[#5C493C] leading-relaxed">
                {currentDrape.desc}
              </p>
              <div className="p-4 rounded-xl bg-[#FBF9F5] border border-[#E5DAC9] inline-flex items-center gap-3">
                <Ruler className="w-5 h-5 text-[#B58938] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#382920]">
                  Recommended Cut: {currentDrape.meterage}
                </span>
              </div>
              <div className="pt-2">
                <Link
                  to={currentDrape.link}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#382920] hover:bg-[#5C493C] text-[#FBF9F5] text-sm font-semibold transition-colors"
                >
                  Shop {currentDrape.label} <ArrowRight className="w-4 h-4 text-[#C9A45C]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
              The Atelier Edit
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
              Featured Fabric Collections
            </h2>
          </div>
          <Link
            to="/shop?featured=true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#382920] hover:text-[#B58938]"
          >
            View All Featured <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-[#F2ECE1] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 6. Promotional Privileges (Light Cream & Soft Gold) */}
      {siteData?.offers && siteData.offers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid md:grid-cols-2 gap-6">
            {siteData.offers.map((offer, idx) => (
              <div
                key={offer._id || idx}
                className={`rounded-3xl p-8 border flex flex-col justify-between ${
                  idx % 2 === 0
                    ? "bg-[#F2ECE1] border-[#DFD2BE]"
                    : "bg-white border-[#E5DAC9]"
                }`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-semibold bg-[#382920] text-[#FBF9F5] mb-4">
                    <Tag className="w-3.5 h-3.5 text-[#C9A45C]" />
                    {offer.badge} &bull; {offer.discountText}
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#382920]">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C493C] leading-relaxed">
                    {offer.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
                  {offer.code && (
                    <span className="text-xs font-mono px-3.5 py-1.5 rounded-full border border-dashed border-[#B58938] text-[#382920] bg-[#FBF9F5]">
                      CODE: {offer.code}
                    </span>
                  )}
                  <Link
                    to={offer.link || "/shop"}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#382920] hover:text-[#B58938]"
                  >
                    Explore Offer <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Best-Selling Fabrics */}
      <section className="bg-white border-y border-[#E5DAC9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
                Patron Favorites
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
                Best-Selling Fabrics
              </h2>
            </div>
            <Link
              to="/shop?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#382920] hover:text-[#B58938]"
            >
              View All Best Sellers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
              Fresh Off The Loom
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?newArrival=true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#382920] hover:text-[#B58938]"
          >
            See New Weaves <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 9. Four Pillars of the Loom */}
      <section className="bg-[#F6F1E7] border-y border-[#E5DAC9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
              The Zari &amp; Loom Promise
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
              Why Discerning Tailors Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Mill-Direct Authenticity",
                desc: "Sourced directly from trusted Faisalabad, Karachi, and Banarsi weavers with verified thread counts.",
              },
              {
                icon: Ruler,
                title: "Cut To Exact Meterage",
                desc: "Order from 1 meter up to full thaan rolls with transparent per-meter pricing in PKR.",
              },
              {
                icon: Truck,
                title: "Nationwide Cash on Delivery",
                desc: "Insured dispatch to 120+ Pakistani cities with Cash on Delivery and live order tracking.",
              },
              {
                icon: ShieldCheck,
                title: "Hand-Inspected Quality",
                desc: "Every cut is checked for weave consistency, width accuracy, and colorfast dyeing.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-[#E5DAC9] space-y-3"
              >
                <div className="w-11 h-11 rounded-full bg-[#FBF9F5] border border-[#E5DAC9] flex items-center justify-center text-[#B58938]">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[#382920]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C493C] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Patron Reviews */}
      {siteData?.testimonials && siteData.testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
              Verified Patron Reviews
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920] mt-1">
              Trusted Across Pakistan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteData.testimonials.slice(0, 3).map((rev) => (
              <div
                key={rev._id}
                className="bg-white rounded-2xl p-7 border border-[#E5DAC9] flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B58938] mb-3">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B58938]" />
                    ))}
                  </div>
                  <p className="font-serif-display text-lg text-[#382920] leading-relaxed italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F2ECE1] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#382920]">
                    {rev.userName} &bull; {rev.city || "Pakistan"}
                  </span>
                  {typeof rev.product === "object" && rev.product?.slug && (
                    <Link
                      to={`/product/${rev.product.slug}`}
                      className="text-[#B58938] hover:underline font-semibold"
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

      {/* 11. Light-Theme Textile Journal Newsletter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#F2ECE1] border border-[#DFD2BE] rounded-3xl p-8 sm:p-14 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
            The Textile Journal
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920]">
            Early Invitations To Seasonal Loom Drops
          </h2>
          <p className="text-sm text-[#5C493C] max-w-xl mx-auto">
            Receive private previews of summer lawn prints, winter khaddar weaves, and seasonal
            atelier privileges.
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
              className="flex-1 px-5 py-3.5 rounded-full bg-white border border-[#E5DAC9] text-[#382920] placeholder-[#7D6A5B] text-sm focus:outline-none focus:border-[#B58938]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#382920] hover:bg-[#5C493C] text-[#FBF9F5] font-semibold text-sm transition-colors"
            >
              Subscribe
            </button>
          </form>

          {newsletterMsg && (
            <p
              className={`text-sm flex items-center justify-center gap-1.5 ${
                newsletterMsg.type === "ok" ? "text-[#382920]" : "text-red-700"
              }`}
            >
              {newsletterMsg.type === "ok" && <CheckCircle2 className="w-4 h-4 text-[#B58938]" />}
              {newsletterMsg.text}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
