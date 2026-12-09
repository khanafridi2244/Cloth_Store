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

  // Review form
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
        document.title = `${data.product.name} | Zari & Loom`;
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
          <div className="aspect-[4/3] bg-[#EFE9DF] rounded-2xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-[#EFE9DF] rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-[#EFE9DF] rounded animate-pulse" />
            <div className="h-32 bg-[#EFE9DF] rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif-display text-3xl text-[#2C1E16]">Fabric Not Found</h1>
        <p className="text-sm text-[#6E5D53]">
          The fabric you are looking for may have been sold out or moved.
        </p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-full bg-[#2C1E16] text-white text-sm font-medium"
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
    <div className="bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#6E5D53] mb-6 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#B8860B]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#B8860B]">Shop</Link>
          <span>/</span>
          <span className="text-[#6E5D53]">{product.category}</span>
          <span>/</span>
          <span className="text-[#2C1E16] font-semibold">{product.name}</span>
        </nav>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-10 bg-white rounded-2xl border border-[#E6DDD0] p-6 sm:p-8">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EFE9DF] border border-[#E6DDD0]">
              <img
                src={activeImage || allImages[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === img ? "border-[#B8860B]" : "border-[#E6DDD0] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Meter Calculator */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
                <span>{product.category}</span>
                {product.subcategory && (
                  <>
                    <span>&bull;</span>
                    <span>{product.subcategory}</span>
                  </>
                )}
                {product.sku && (
                  <span className="ml-auto text-[#6E5D53] font-mono">SKU: {product.sku}</span>
                )}
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mt-2">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1 text-[#B8860B]">
                  <Star className="w-4 h-4 fill-[#B8860B]" />
                  <span className="text-sm font-bold text-[#2C1E16]">
                    {product.rating?.toFixed(1) || "4.8"}
                  </span>
                  <span className="text-xs text-[#6E5D53]">({reviews.length} reviews)</span>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    product.inStock
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {product.inStock
                    ? `In Stock (${product.stockMeters} meters available)`
                    : "Currently Out of Stock"}
                </span>
              </div>
            </div>

            {/* Price Per Meter */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E6DDD0] flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6E5D53] font-medium">
                  Price Per Meter (PKR)
                </p>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-3xl font-bold text-[#2C1E16]">
                    {formatPKR(product.pricePerMeter)}
                  </span>
                  <span className="text-sm text-[#6E5D53]">/ meter</span>
                  {product.originalPricePerMeter && product.originalPricePerMeter > product.pricePerMeter && (
                    <span className="text-sm text-[#6E5D53] line-through">
                      {formatPKR(product.originalPricePerMeter)}/m
                    </span>
                  )}
                </div>
              </div>
              {product.discountPercent && product.discountPercent > 0 ? (
                <span className="px-3 py-1 rounded-full bg-[#2C1E16] text-[#D4AF37] text-xs font-bold">
                  Save {product.discountPercent}%
                </span>
              ) : null}
            </div>

            <p className="text-sm text-[#6E5D53] leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2C1E16] mb-2.5">
                  Available Color:{" "}
                  <span className="text-[#B8860B]">{selectedColor?.name}</span>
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
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                        idx === selectedColorIdx
                          ? "border-[#2C1E16] bg-[#2C1E16] text-white"
                          : "border-[#E6DDD0] bg-white text-[#2C1E16] hover:border-[#B8860B]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/40"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Meter Selector & Automatic Price Calculation */}
            <div className="p-5 rounded-xl bg-[#EFE9DF]/60 border border-[#E6DDD0] space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#2C1E16]">
                  Select Quantity in Meters
                </label>
                <span className="text-xs text-[#6E5D53]">
                  Typical Shalwar Kameez: 4m – 5m &bull; Shirt: 2.5m
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[1, 2.5, 3, 4, 5, 7].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    disabled={preset > product.stockMeters}
                    onClick={() => handleMetersChange(preset)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      meters === preset
                        ? "bg-[#2C1E16] text-white border-[#2C1E16]"
                        : "bg-white text-[#2C1E16] border-[#E6DDD0] hover:border-[#B8860B]"
                    } disabled:opacity-40`}
                  >
                    {preset}m
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="inline-flex items-center bg-white border border-[#E6DDD0] rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleMetersChange(meters - 0.5)}
                    className="p-2.5 hover:bg-[#FAF7F2] text-[#2C1E16]"
                    aria-label="Decrease meters"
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
                    className="w-20 text-center font-semibold text-sm text-[#2C1E16] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleMetersChange(meters + 0.5)}
                    className="p-2.5 hover:bg-[#FAF7F2] text-[#2C1E16]"
                    aria-label="Increase meters"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xs text-[#6E5D53]">
                    {formatMeters(meters)} &times; {formatPKR(product.pricePerMeter)}/m
                  </p>
                  <p className="text-xl font-bold text-[#2C1E16]">
                    Total: {formatPKR(calculatedTotal)}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white font-semibold text-sm transition-colors disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                Add to Cart
              </button>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleBuyNow}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B8860B] hover:bg-[#C59B27] text-white font-semibold text-sm transition-colors disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                Buy Now
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                title="Save to Wishlist"
                className={`p-3.5 rounded-full border transition-colors ${
                  wishlisted
                    ? "bg-[#B8860B] border-[#B8860B] text-white"
                    : "border-[#E6DDD0] text-[#2C1E16] hover:border-[#B8860B]"
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {addedBanner && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-700" />
                  Added {formatMeters(meters)} of {product.name} to your cart.
                </span>
                <Link to="/cart" className="font-semibold underline">
                  View Cart
                </Link>
              </div>
            )}

            {/* Fabric Specifications */}
            <div className="pt-4 border-t border-[#E6DDD0]">
              <h2 className="font-serif-display text-lg font-semibold text-[#2C1E16] mb-3">
                Textile Specifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-[#6E5D53] block">Composition</span>
                    <span className="font-medium text-[#2C1E16]">{product.composition}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] flex items-start gap-2.5">
                  <Ruler className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-[#6E5D53] block">Fabric Width</span>
                    <span className="font-medium text-[#2C1E16]">{product.fabricWidth}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] flex items-start gap-2.5">
                  <SunSnow className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-[#6E5D53] block">Season</span>
                    <span className="font-medium text-[#2C1E16]">{product.season}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-[#6E5D53] block">Quality &amp; Texture</span>
                    <span className="font-medium text-[#2C1E16]">{product.qualityTexture}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#6E5D53]">
                {product.designsPatterns?.length > 0 && (
                  <div>
                    <strong className="text-[#2C1E16]">Patterns:</strong>{" "}
                    {product.designsPatterns.join(", ")}
                  </div>
                )}
                {product.recommendedUses?.length > 0 && (
                  <div>
                    <strong className="text-[#2C1E16]">Recommended Uses:</strong>{" "}
                    {product.recommendedUses.join(", ")}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-12 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6DDD0] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif-display text-2xl font-semibold text-[#2C1E16]">
              Customer Reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="text-sm text-[#6E5D53]">
                No reviews yet. Be the first to share your experience with this fabric.
              </p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev._id} className="pb-4 border-b border-[#FAF7F2] last:border-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#2C1E16]">
                        {rev.userName} {rev.city ? `(${rev.city})` : ""}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#B8860B]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-[#B8860B]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#6E5D53] mt-1.5">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6DDD0] p-6 sm:p-8">
            <h3 className="font-serif-display text-xl font-semibold text-[#2C1E16] mb-4">
              Write a Review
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
                    className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="City (e.g. Lahore)"
                    value={revCity}
                    onChange={(e) => setRevCity(e.target.value)}
                    className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRevRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= revRating ? "fill-[#B8860B] text-[#B8860B]" : "text-[#D6C8B8]"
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
                placeholder="Share your thoughts on fabric weave, drape, and quality..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg focus:outline-none focus:border-[#B8860B]"
              />

              <button
                type="submit"
                disabled={revSubmitting}
                className="w-full py-2.5 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white text-sm font-semibold transition-colors"
              >
                {revSubmitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2C1E16] mb-6">
              Related Fabrics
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
