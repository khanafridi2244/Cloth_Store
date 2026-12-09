import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPKR, formatMeters } from "../utils/format";

export const Cart: React.FC = () => {
  const { items, subtotal, shippingFee, totalAmount, updateMeters, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF7F2] min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-[#E6DDD0] p-10 max-w-md w-full text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#EFE9DF] flex items-center justify-center text-[#B8860B]">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h1 className="font-serif-display text-2xl font-semibold text-[#2C1E16]">
            Your Fabric Cart is Empty
          </h1>
          <p className="text-sm text-[#6E5D53]">
            Explore our cottons, summer lawns, pure silks, and winter khaddar collections.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2C1E16] text-white text-sm font-semibold hover:bg-[#4A3528] transition-colors"
          >
            Browse Fabrics <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mb-8">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const lineTotal = Math.round(item.pricePerMeter * item.meters);
              return (
                <div
                  key={`${item.productId}-${item.color}`}
                  className="bg-white rounded-xl border border-[#E6DDD0] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-24 h-24 rounded-lg overflow-hidden bg-[#EFE9DF] shrink-0"
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-1">
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif-display text-lg font-semibold text-[#2C1E16] hover:text-[#B8860B]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#6E5D53]">
                      Color: <strong className="text-[#2C1E16]">{item.color}</strong> &bull;{" "}
                      {formatPKR(item.pricePerMeter)} / meter
                    </p>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="inline-flex items-center border border-[#E6DDD0] rounded-lg bg-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() => updateMeters(item.productId, item.color, item.meters - 0.5)}
                        className="p-2 text-[#2C1E16] hover:bg-[#EFE9DF]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-[#2C1E16]">
                        {formatMeters(item.meters)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateMeters(item.productId, item.color, item.meters + 0.5)}
                        className="p-2 text-[#2C1E16] hover:bg-[#EFE9DF]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[90px]">
                      <p className="font-bold text-[#2C1E16]">{formatPKR(lineTotal)}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.color)}
                      className="p-2 text-[#6E5D53] hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-[#E6DDD0] p-6 space-y-5 sticky top-28">
              <h2 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-[#6E5D53]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#2C1E16]">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6E5D53]">
                  <span>Delivery Charges</span>
                  <span className="font-medium text-[#2C1E16]">
                    {shippingFee === 0 ? "Free" : formatPKR(shippingFee)}
                  </span>
                </div>
                {subtotal < 5000 && (
                  <p className="text-xs text-[#B8860B] bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E6DDD0]">
                    Add {formatPKR(5000 - subtotal)} more for complimentary nationwide delivery.
                  </p>
                )}
                <div className="pt-3 border-t border-[#E6DDD0] flex justify-between text-base font-bold text-[#2C1E16]">
                  <span>Total (PKR)</span>
                  <span>{formatPKR(totalAmount)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="w-full py-3.5 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
