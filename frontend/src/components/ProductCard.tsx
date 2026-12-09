import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Star, Scissors } from "lucide-react";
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

  const [activeColorIdx, setActiveColorIdx] = useState(0);

  const activeColor = product.colors?.[activeColorIdx];
  const displayImage =
    activeColor?.image ||
    product.images?.[0] ||
    "/images/fabrics/cotton-ivory.jpg";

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
    addToCart(product, product.minOrderMeters || 1, activeColor?.name, displayImage);
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group atelier-card rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Tactile Swatch Frame */}
      <div className="p-2.5 pb-0">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F2ECE1]">
          <img
            src={displayImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />

          {/* Top-Left Editorial Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            {product.discountPercent && product.discountPercent > 0 ? (
              <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold bg-[#382920] text-[#FBF9F5] rounded-full">
                {product.discountPercent}% Off
              </span>
            ) : null}
            {product.isNewArrival && (
              <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-[#FBF9F5]/95 text-[#382920] rounded-full border border-[#E5DAC9]">
                New Weave
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            onClick={handleWishlist}
            aria-label="Toggle Wishlist"
            className={`absolute top-2.5 right-2.5 p-2 rounded-full transition-colors ${
              wishlisted
                ? "bg-[#B58938] text-white"
                : "bg-[#FBF9F5]/90 text-[#382920] hover:bg-[#382920] hover:text-white"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>

          {/* Hover Season / Width Stamp */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="px-2.5 py-1 rounded-full bg-[#FBF9F5]/95 text-[10px] font-semibold text-[#5C493C] border border-[#E5DAC9]">
              {product.season} &bull; {product.fabricWidth?.split(" ")[0] || "54\""}
            </span>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 bg-[#FBF9F5]/75 backdrop-blur-[2px] flex items-center justify-center">
              <span className="px-4 py-1.5 bg-[#382920] text-[#FBF9F5] text-xs font-semibold rounded-full">
                Sold Out
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Swatch Details */}
      <div className="p-4 pt-3.5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#7D6A5B] font-medium">
            <span className="truncate">{product.subcategory || product.category}</span>
            <span className="flex items-center gap-1 text-[#B58938] font-semibold shrink-0">
              <Star className="w-3 h-3 fill-[#B58938]" />
              {product.rating?.toFixed(1) || "4.8"}
            </span>
          </div>

          <h3 className="font-serif-display text-xl font-semibold text-[#382920] group-hover:text-[#B58938] transition-colors mt-1 leading-snug line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-[#7D6A5B] mt-1 line-clamp-1">
            {product.composition}
          </p>
        </div>

        {/* Interactive Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((c, idx) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveColorIdx(idx);
                }}
                className={`w-4 h-4 rounded-full border transition-transform ${
                  idx === activeColorIdx
                    ? "border-[#382920] scale-110 ring-1 ring-[#B58938] ring-offset-1"
                    : "border-[#DFD2BE] hover:scale-105"
                }`}
                style={{ backgroundColor: c.hex || "#382920" }}
              />
            ))}
            {activeColor && (
              <span className="text-[11px] text-[#7D6A5B] ml-1 truncate">
                {activeColor.name}
              </span>
            )}
          </div>
        )}

        {/* PKR Price + Cut From Bolt */}
        <div className="pt-2.5 border-t border-[#F2ECE1] flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-bold text-[#382920]">
                {formatPKR(product.pricePerMeter)}
              </span>
              <span className="text-[11px] text-[#7D6A5B]">/ meter</span>
            </div>
            {product.originalPricePerMeter && product.originalPricePerMeter > product.pricePerMeter && (
              <span className="text-[11px] text-[#7D6A5B] line-through">
                {formatPKR(product.originalPricePerMeter)}/m
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F1E7] border border-[#E5DAC9] hover:bg-[#382920] hover:text-[#FBF9F5] hover:border-[#382920] text-[#382920] text-xs font-semibold transition-colors disabled:opacity-40"
          >
            <Scissors className="w-3 h-3 text-[#B58938]" />
            Cut 1m
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
