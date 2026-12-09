import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CheckCircle2, Truck, Banknote, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";
import { formatPKR, formatMeters } from "../utils/format";
import type { Order } from "../types";

export const Checkout: React.FC = () => {
  const { items, subtotal, shippingFee, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("Karachi");
  const [province, setProvince] = useState("Sindh");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"Cash on Delivery" | "Bank Transfer">(
    "Cash on Delivery"
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (user?.addresses && user.addresses.length > 0) {
      const def = user.addresses.find((a) => a.isDefault) || user.addresses[0];
      setFullName(def.fullName);
      setPhone(def.phone);
      setStreet(def.street);
      setCity(def.city);
      setProvince(def.province);
      setPostalCode(def.postalCode || "");
    }
  }, [user]);

  if (confirmedOrder) {
    return (
      <div className="bg-[#FAF7F2] min-h-[75vh] py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#E6DDD0] p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B8860B] font-semibold">
            Order Confirmed
          </p>
          <h1 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
            Thank You, {confirmedOrder.shippingAddress.fullName}
          </h1>
          <p className="text-sm text-[#6E5D53]">
            Your fabric order has been received and queued for cutting and dispatch.
          </p>

          <div className="bg-[#FAF7F2] rounded-xl border border-[#E6DDD0] p-5 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6E5D53]">Order Number</span>
              <span className="font-mono font-bold text-[#2C1E16]">{confirmedOrder.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E5D53]">Payment Method</span>
              <span className="font-medium text-[#2C1E16]">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E5D53]">Total Payable</span>
              <span className="font-bold text-[#2C1E16]">{formatPKR(confirmedOrder.totalAmount)}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to={`/track-order?order=${confirmedOrder.orderNumber}`}
              className="px-6 py-3 rounded-full bg-[#2C1E16] text-white text-sm font-semibold hover:bg-[#4A3528]"
            >
              Track Order
            </Link>
            <Link
              to="/shop"
              className="px-6 py-3 rounded-full border border-[#E6DDD0] text-[#2C1E16] text-sm font-semibold hover:border-[#B8860B]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF7F2] min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <h1 className="font-serif-display text-2xl text-[#2C1E16]">No items in your cart</h1>
        <button
          type="button"
          onClick={() => navigate("/shop")}
          className="px-6 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-medium"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post<Order>("/orders", {
        customerEmail: email,
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          color: i.color,
          meters: i.meters,
          image: i.image,
        })),
        shippingAddress: { fullName, phone, street, city, province, postalCode },
        paymentMethod,
        notes,
      });
      clearCart();
      setConfirmedOrder(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not place order. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
          {/* Shipping & Payment */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E6DDD0] p-6 space-y-4">
              <h2 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                1. Shipping Details
              </h2>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Province *</label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  >
                    <option value="Sindh">Sindh</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                    <option value="ICT">Islamabad (ICT)</option>
                    <option value="Balochistan">Balochistan</option>
                    <option value="Azad Kashmir / GB">Azad Kashmir / Gilgit-Baltistan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="House / Flat No., Street, Sector / Block"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Postal Code</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6DDD0] p-6 space-y-4">
              <h2 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                2. Payment Method
              </h2>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("Cash on Delivery")}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                    paymentMethod === "Cash on Delivery"
                      ? "border-[#2C1E16] bg-[#FAF7F2]"
                      : "border-[#E6DDD0]"
                  }`}
                >
                  <Truck className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-sm text-[#2C1E16] block">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-xs text-[#6E5D53]">Pay in cash upon parcel arrival</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("Bank Transfer")}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                    paymentMethod === "Bank Transfer"
                      ? "border-[#2C1E16] bg-[#FAF7F2]"
                      : "border-[#E6DDD0]"
                  }`}
                >
                  <Banknote className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-sm text-[#2C1E16] block">
                      Direct Bank Transfer
                    </span>
                    <span className="text-xs text-[#6E5D53]">IBFT / Raast transfer before dispatch</span>
                  </div>
                </button>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#6E5D53] block mb-1">
                  Cutting / Delivery Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Please keep 5 meters as one continuous uncut piece."
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#E6DDD0] p-6 space-y-5 sticky top-28">
              <h2 className="font-serif-display text-xl font-semibold text-[#2C1E16]">
                Order Summary
              </h2>

              <div className="divide-y divide-[#FAF7F2] max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.color}`}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#2C1E16]">{item.name}</p>
                      <p className="text-xs text-[#6E5D53]">
                        {item.color} &bull; {formatMeters(item.meters)} &times;{" "}
                        {formatPKR(item.pricePerMeter)}
                      </p>
                    </div>
                    <span className="font-semibold text-[#2C1E16]">
                      {formatPKR(Math.round(item.pricePerMeter * item.meters))}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E6DDD0] space-y-2 text-sm">
                <div className="flex justify-between text-[#6E5D53]">
                  <span>Subtotal</span>
                  <span>{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6E5D53]">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? "Free" : formatPKR(shippingFee)}</span>
                </div>
                <div className="pt-2 border-t border-[#E6DDD0] flex justify-between text-lg font-bold text-[#2C1E16]">
                  <span>Total Payable</span>
                  <span>{formatPKR(totalAmount)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#B8860B] hover:bg-[#C59B27] text-white font-semibold text-sm transition-colors disabled:opacity-50"
              >
                {submitting ? "Placing Order..." : `Confirm Order (${formatPKR(totalAmount)})`}
              </button>

              <p className="text-xs text-[#6E5D53] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
                Hand-inspected fabric cuts with nationwide insured delivery
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
