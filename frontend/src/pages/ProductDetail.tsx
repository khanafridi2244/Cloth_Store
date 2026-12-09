import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Zap,
  Star,
  Check,
  Ruler,
  Layers,
  SunSnow,
  Sparkles,
  Minus,
  Plus,
  Scissors,
} from "lucide-react";
import api from "../api/client";
import type { Product, Review } from "../types";
import { formatPKR, formatMeters } from "../utils/format";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import ProductCard from "../components/ProductCard";

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user, isInWishlist, toggleWishlist } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImage, setActiveImage] = useState("");
  const [meters, setMeters] = useState<number>(3);
  const [addedBanner, setAddedBanner] = useState(false);

  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [revName, setRevName] = useState(user?.name || "");
  const [revCity, setRevCity] = useState("Lahore");
  const [revSubmitting, setRevSubmitting] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get<{
          product: Product;
          reviews: Review[];
          relatedProducts: Product[];
        }>(`/products/${slug}`);
        setProduct(data.product);
        setReviews(data.reviews);
        setRelated(data.relatedProducts);
        setMeters(data.product.minOrderMeters || 1);
        setSelectedColorIdx(0);
        const firstImg = data.product.images?.[0] || data.product.colors?.[0]?.image || "";
        setActiveImage(firstImg);
        document.title = `${data.product.name} | Brother Fabrics`;
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-[4/3] bg-[#F2ECE1] rounded-3xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-[#F2ECE1] rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-[#F2ECE1] rounded animate-pulse" />
            <div className="h-32 bg-[#F2ECE1] rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif-display text-3xl text-[#382920]">Fabric Not Found</h1>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-full bg-[#382920] text-[#FBF9F5] text-sm font-medium"
        >
          Browse All Fabrics
        </Link>
      </div>
    );
  }

  const allImages = Array.from(
    new Set([
      ...(product.images || []),
      ...(product.colors?.map((c) => c.image).filter(Boolean) as string[]),
    ])
  );
  const selectedColor = product.colors?.[selectedColorIdx];
  const calculatedTotal = Math.round(product.pricePerMeter * meters);
  const wishlisted = isInWishlist(product._id);

  const handleMetersChange = (val: number) => {
    const min = product.minOrderMeters || 1;
    const max = Math.max(min, product.stockMeters);
    const clamped = Math.max(min, Math.min(max, val));
    setMeters(Number(clamped.toFixed(1)));
  };

  const handleAddToCart = () => {
    addToCart(product, meters, selectedColor?.name, activeImage || allImages[0]);
    setAddedBanner(true);
    setTimeout(() => setAddedBanner(false), 3000);
  };

  const handleBuyNow = () => {
    addToCart(product, meters, selectedColor?.name, activeImage || allImages[0]);
    navigate("/checkout");
  };

  const handleWishlist = async () => {
    try {
      await toggleWishlist(product._id);
    } catch {
      navigate("/login");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revComment.trim()) return;
    setRevSubmitting(true);
    try {
      const { data } = await api.post(`/products/${product._id}/reviews`, {
        rating: revRating,
        comment: revComment,
        userName: user?.name || revName || "Verified Patron",
        city: revCity,
      });
      setReviews((prev) => [data.review, ...prev]);
      setProduct((prev) =>
        prev ? { ...prev, rating: data.rating, numReviews: data.numReviews } : prev
      );
      setRevComment("");
    } catch (err) {
      console.error("Failed to post review", err);
    } finally {
      setRevSubmitting(false);
    }
  };

  return (
    <div className="atelier-surface py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-[#7D6A5B] mb-6 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#B58938]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#B58938]">Shop</Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-[#382920] font-semibold">{product.name}</span>
        </nav>

        {/* Main Atelier Dossier */}
        <div className="grid lg:grid-cols-12 gap-10 bg-white rounded-3xl border border-[#E5DAC9] p-6 sm:p-10 shadow-sm">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="group aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2ECE1] border border-[#E5DAC9]">
              <img
                src={activeImage || allImages[0]}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-24 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === img
                        ? "border-[#B58938] shadow-sm"
                        : "border-[#E5DAC9] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} swatch ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Yardage Quick Guide */}
            <div className="p-4 rounded-2xl bg-[#FBF9F5] border border-[#E5DAC9] text-xs text-[#5C493C] flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[#382920] flex items-center gap-1.5">
                <Scissors className="w-4 h-4 text-[#B58938]" />
                Tailoring Yardage Guide:
              </span>
              <span>Shirt: 2.5m &bull; Trouser: 2m &bull; Full Shalwar Kameez: 4.5m – 5m</span>
            </div>
          </div>

          {/* Info & Meterage Calculator */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B58938]">
                <span>{product.category}</span>
                {product.subcategory && (
                  <>
                    <span>&bull;</span>
                    <span>{product.subcategory}</span>
                  </>
                )}
                {product.sku && (
                  <span className="ml-auto text-[#7D6A5B] font-mono">{product.sku}</span>
                )}
              </div>

              <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#382920] mt-2 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1 text-[#B58938]">
                  <Star className="w-4 h-4 fill-[#B58938]" />
                  <span className="text-sm font-bold text-[#382920]">
                    {product.rating?.toFixed(1) || "4.8"}
                  </span>
                  <span className="text-xs text-[#7D6A5B]">({reviews.length} reviews)</span>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-0.5 rounded-full ${
                    product.inStock
                      ? "bg-[#F6F1E7] text-[#382920] border border-[#DFD2BE]"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {product.inStock
                    ? `${product.stockMeters} meters on bolt`
                    : "Out of Stock"}
                </span>
              </div>
            </div>

            {/* Price Per Meter */}
            <div className="p-5 rounded-2xl bg-[#F6F1E7] border border-[#E5DAC9] flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#7D6A5B] font-semibold">
                  Price Per Meter (PKR)
                </p>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-3xl font-bold text-[#382920]">
                    {formatPKR(product.pricePerMeter)}
                  </span>
                  <span className="text-sm text-[#5C493C]">/ meter</span>
                  {product.originalPricePerMeter && product.originalPricePerMeter > product.pricePerMeter && (
                    <span className="text-sm text-[#7D6A5B] line-through">
                      {formatPKR(product.originalPricePerMeter)}/m
                    </span>
                  )}
                </div>
              </div>
              {product.discountPercent && product.discountPercent > 0 ? (
                <span className="px-3.5 py-1 rounded-full bg-[#382920] text-[#FBF9F5] text-xs font-semibold">
                  Save {product.discountPercent}%
                </span>
              ) : null}
            </div>

            <p className="text-sm sm:text-base text-[#5C493C] leading-relaxed">
              {product.description}
            </p>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#382920] mb-2.5">
                  Shade: <span className="text-[#B58938]">{selectedColor?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        if (c.image) setActiveImage(c.image);
                      }}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all ${
                        idx === selectedColorIdx
                          ? "border-[#382920] bg-[#382920] text-[#FBF9F5]"
                          : "border-[#E5DAC9] bg-[#FBF9F5] text-[#382920] hover:border-[#B58938]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/50"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Meter Calculator */}
            <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#DFD2BE] space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#382920]">
                  Select Cut Length (Meters)
                </label>
                <span className="text-xs text-[#7D6A5B]">Instant PKR calculation</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[1, 2.5, 3, 4, 5, 7].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    disabled={preset > product.stockMeters}
                    onClick={() => handleMetersChange(preset)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      meters === preset
                        ? "bg-[#382920] text-[#FBF9F5] border-[#382920]"
                        : "bg-white text-[#382920] border-[#E5DAC9] hover:border-[#B58938]"
                    } disabled:opacity-40`}
                  >
                    {preset}m
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="inline-flex items-center bg-white border border-[#E5DAC9] rounded-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleMetersChange(meters - 0.5)}
                    className="p-2.5 hover:bg-[#F6F1E7] text-[#382920]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    step="0.5"
                    min={product.minOrderMeters || 1}
                    max={product.stockMeters}
                    value={meters}
                    onChange={(e) => handleMetersChange(Number(e.target.value))}
                    className="w-16 text-center font-semibold text-sm text-[#382920] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleMetersChange(meters + 0.5)}
                    className="p-2.5 hover:bg-[#F6F1E7] text-[#382920]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xs text-[#7D6A5B]">
                    {formatMeters(meters)} &times; {formatPKR(product.pricePerMeter)}/m
                  </p>
                  <p className="text-2xl font-bold text-[#382920]">
                    {formatPKR(calculatedTotal)}
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#382920] hover:bg-[#5C493C] text-[#FBF9F5] font-semibold text-sm transition-colors disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4 text-[#C9A45C]" />
                Add to Bag
              </button>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleBuyNow}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B58938] hover:bg-[#C9A45C] text-white font-semibold text-sm transition-colors disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                Buy Now
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                className={`p-3.5 rounded-full border transition-colors ${
                  wishlisted
                    ? "bg-[#B58938] border-[#B58938] text-white"
                    : "border-[#E5DAC9] text-[#382920] hover:border-[#B58938]"
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {addedBanner && (
              <div className="p-3.5 rounded-xl bg-[#F6F1E7] border border-[#C9A45C] text-[#382920] text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B58938]" />
                  Added {formatMeters(meters)} of {product.name} to your bag.
                </span>
                <Link to="/cart" className="font-semibold underline">
                  View Bag
                </Link>
              </div>
            )}

            {/* Fabric Dossier */}
            <div className="pt-4 border-t border-[#E5DAC9]">
              <h2 className="font-serif-display text-xl font-semibold text-[#382920] mb-3">
                Fabric Dossier
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-xl bg-[#FBF9F5] border border-[#E5DAC9] flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#B58938] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#7D6A5B] block">
                      Composition
                    </span>
                    <span className="font-medium text-[#382920]">{product.composition}</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FBF9F5] border border-[#E5DAC9] flex items-start gap-2.5">
                  <Ruler className="w-4 h-4 text-[#B58938] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#7D6A5B] block">
                      Fabric Width
                    </span>
                    <span className="font-medium text-[#382920]">{product.fabricWidth}</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FBF9F5] border border-[#E5DAC9] flex items-start gap-2.5">
                  <SunSnow className="w-4 h-4 text-[#B58938] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#7D6A5B] block">
                      Season
                    </span>
                    <span className="font-medium text-[#382920]">{product.season}</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FBF9F5] border border-[#E5DAC9] flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B58938] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#7D6A5B] block">
                      Texture &amp; Finish
                    </span>
                    <span className="font-medium text-[#382920]">{product.qualityTexture}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#5C493C]">
                {product.designsPatterns?.length > 0 && (
                  <div>
                    <strong className="text-[#382920]">Patterns:</strong>{" "}
                    {product.designsPatterns.join(", ")}
                  </div>
                )}
                {product.recommendedUses?.length > 0 && (
                  <div>
                    <strong className="text-[#382920]">Recommended Uses:</strong>{" "}
                    {product.recommendedUses.join(", ")}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-12 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E5DAC9] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif-display text-2xl font-semibold text-[#382920]">
              Patron Reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="text-sm text-[#7D6A5B]">
                No reviews yet. Be the first to share your tailoring experience.
              </p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev._id} className="pb-4 border-b border-[#F2ECE1] last:border-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#382920]">
                        {rev.userName} {rev.city ? `(${rev.city})` : ""}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#B58938]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-[#B58938]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#5C493C] mt-1.5">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E5DAC9] p-6 sm:p-8">
            <h3 className="font-serif-display text-2xl font-semibold text-[#382920] mb-4">
              Share Your Review
            </h3>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              {!user && (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    className="px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#E5DAC9] rounded-xl"
                  />
                  <input
                    type="text"
                    placeholder="City (e.g. Lahore)"
                    value={revCity}
                    onChange={(e) => setRevCity(e.target.value)}
                    className="px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#E5DAC9] rounded-xl"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#7D6A5B] block mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setRevRating(star)} className="p-1">
                      <Star
                        className={`w-5 h-5 ${
                          star <= revRating ? "fill-[#B58938] text-[#B58938]" : "text-[#DFD2BE]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                required
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Share your thoughts on weave, drape, and tailoring..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#E5DAC9] rounded-xl focus:outline-none focus:border-[#B58938]"
              />

              <button
                type="submit"
                disabled={revSubmitting}
                className="w-full py-2.5 rounded-full bg-[#382920] hover:bg-[#5C493C] text-[#FBF9F5] text-sm font-semibold transition-colors"
              >
                {revSubmitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif-display text-3xl font-semibold text-[#382920] mb-6">
              Complementary Weaves
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
