import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "../types";
import { formatPKR } from "../utils/format";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useAuth();
  const navigate = useNavigate();

  const primaryImage =
    product.images?.[0] ||
    product.colors?.[0]?.image ||
    "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80";

  const wishlisted = isInWishlist(product._id);

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await toggleWishlist(product._id);
    } catch {
      navigate("/login");
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.minOrderMeters || 1);
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group bg-white rounded-xl border border-[#E6DDD0] overflow-hidden hover:shadow-lg hover:border-[#B8860B]/50 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE9DF]">
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.discountPercent && product.discountPercent > 0 ? (
            <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#2C1E16] text-[#D4AF37] rounded-full">
              {product.discountPercent}% OFF
            </span>
          ) : null}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#FAF7F2]/95 text-[#2C1E16] rounded-full border border-[#E6DDD0]">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Toggle Wishlist"
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
            wishlisted
              ? "bg-[#B8860B] text-white"
              : "bg-white/90 text-[#2C1E16] hover:bg-[#2C1E16] hover:text-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-[#2C1E16]/50 flex items-center justify-center">
            <span className="px-4 py-1.5 bg-white text-[#2C1E16] text-xs font-semibold rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#6E5D53] mb-1">
            <span>{product.subcategory || product.category}</span>
            <span className="flex items-center gap-1 text-[#B8860B] font-semibold">
              <Star className="w-3 h-3 fill-[#B8860B]" />
              {product.rating?.toFixed(1) || "4.8"}
            </span>
          </div>

          <h3 className="font-serif-display text-base font-semibold text-[#2C1E16] group-hover:text-[#B8860B] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-[#6E5D53] mt-1 line-clamp-1">
            {product.composition} &bull; {product.season}
          </p>
        </div>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-4 h-4 rounded-full border border-[#E6DDD0]"
                style={{ backgroundColor: c.hex || "#2C1E16" }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[11px] text-[#6E5D53]">+{product.colors.length - 4}</span>
            )}
          </div>
        )}

        {/* Price + Quick Add */}
        <div className="pt-2 border-t border-[#FAF7F2] flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-[#2C1E16]">
                {formatPKR(product.pricePerMeter)}
              </span>
              <span className="text-xs text-[#6E5D53]">/meter</span>
            </div>
            {product.originalPricePerMeter && product.originalPricePerMeter > product.pricePerMeter && (
              <span className="text-xs text-[#6E5D53] line-through">
                {formatPKR(product.originalPricePerMeter)}/m
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EFE9DF] hover:bg-[#2C1E16] text-[#2C1E16] hover:text-white text-xs font-semibold transition-colors disabled:opacity-40"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add 1m
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
