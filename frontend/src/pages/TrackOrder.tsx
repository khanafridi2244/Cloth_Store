import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { PackageSearch, CheckCircle2, Truck, Clock } from "lucide-react";
import api from "../api/client";
import type { Order } from "../types";
import { formatPKR, formatMeters } from "../utils/format";

export const TrackOrder: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [orderNum, setOrderNum] = useState(searchParams.get("order") || "");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const lookup = async (num: string) => {
    if (!num.trim()) return;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get<Order>(`/orders/track/${encodeURIComponent(num.trim())}`);
      setOrder(data);
    } catch (err: any) {
      setOrder(null);
      setError(err.response?.data?.message || "Order not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initial = searchParams.get("order");
    if (initial) lookup(initial);
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookup(orderNum);
  };

  const steps = ["Pending", "Processing", "Shipped", "Delivered"];
  const activeStepIdx = order ? steps.indexOf(order.status) : -1;

  return (
    <div className="bg-[#FAF7F2] min-h-[75vh] py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <PackageSearch className="w-10 h-10 text-[#B8860B] mx-auto" />
          <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2C1E16]">
            Track Your Fabric Order
          </h1>
          <p className="text-sm text-[#6E5D53]">
            Enter your Order Number (e.g., <span className="font-mono">ZL-2026-104892</span>) to
            check live cutting and dispatch status.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            value={orderNum}
            onChange={(e) => setOrderNum(e.target.value)}
            placeholder="Enter Order Number (e.g. ZL-2026-104892)"
            className="flex-1 px-5 py-3.5 rounded-full bg-white border border-[#E6DDD0] text-sm focus:outline-none focus:border-[#B8860B]"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white text-sm font-semibold transition-colors"
          >
            {loading ? "Searching..." : "Track Order"}
          </button>
        </form>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        {order && (
          <div className="bg-white rounded-2xl border border-[#E6DDD0] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6DDD0]">
              <div>
                <p className="text-xs text-[#6E5D53]">Order Number</p>
                <p className="font-mono text-lg font-bold text-[#2C1E16]">{order.orderNumber}</p>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-[#EFE9DF] text-[#2C1E16] text-xs font-bold uppercase tracking-wider">
                {order.status}
              </span>
            </div>

            {activeStepIdx >= 0 && (
              <div className="grid grid-cols-4 gap-2 py-2">
                {steps.map((s, idx) => (
                  <div key={s} className="text-center space-y-2">
                    <div
                      className={`h-2 rounded-full ${
                        idx <= activeStepIdx ? "bg-[#B8860B]" : "bg-[#EFE9DF]"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold flex items-center justify-center gap-1 ${
                        idx <= activeStepIdx ? "text-[#2C1E16]" : "text-[#6E5D53]"
                      }`}
                    >
                      {idx < activeStepIdx ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B8860B]" />
                      ) : idx === activeStepIdx ? (
                        <Truck className="w-3.5 h-3.5 text-[#B8860B]" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="divide-y divide-[#FAF7F2]">
              {order.items.map((item, i) => (
                <div key={i} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-semibold text-[#2C1E16]">{item.name}</p>
                    <p className="text-xs text-[#6E5D53]">
                      {item.color} &bull; {formatMeters(item.meters)} &times;{" "}
                      {formatPKR(item.pricePerMeter)}/m
                    </p>
                  </div>
                  <span className="font-bold text-[#2C1E16]">{formatPKR(item.lineTotal)}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E6DDD0] flex flex-wrap justify-between gap-4 text-sm">
              <div className="text-[#6E5D53]">
                Delivering to:{" "}
                <strong className="text-[#2C1E16]">
                  {order.shippingAddress.fullName}, {order.shippingAddress.city}
                </strong>
              </div>
              <div className="font-bold text-[#2C1E16]">
                Total: {formatPKR(order.totalAmount)} ({order.paymentMethod})
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
