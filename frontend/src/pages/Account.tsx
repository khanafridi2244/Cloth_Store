import React, { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { Package, MapPin, Heart, User as UserIcon, LogOut, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";
import type { Order, Product } from "../types";
import { formatPKR, formatMeters } from "../utils/format";
import ProductCard from "../components/ProductCard";

export const Account: React.FC = () => {
  const { user, refreshProfile, logoutCustomer } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [tab, setTab] = useState(searchParams.get("tab") || "orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Profile form
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [profileMsg, setProfileMsg] = useState("");

  // New Address
  const [addrForm, setAddrForm] = useState({
    label: "Home",
    fullName: user?.name || "",
    phone: user?.phone || "",
    street: "",
    city: "",
    province: "Punjab",
    postalCode: "",
  });

  useEffect(() => {
    setTab(searchParams.get("tab") || "orders");
  }, [searchParams]);

  useEffect(() => {
    api
      .get<Order[]>("/orders/my-orders")
      .then((res) => setOrders(res.data))
      .catch(() => {})
      .finally(() => setLoadingOrders(false));
  }, []);

  const handleTab = (t: string) => {
    setTab(t);
    setSearchParams({ tab: t });
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg("");
    try {
      await api.put("/auth/profile", {
        name,
        phone,
        currentPassword: currentPassword || undefined,
        newPassword: newPassword || undefined,
      });
      await refreshProfile();
      setCurrentPassword("");
      setNewPassword("");
      setProfileMsg("Account information updated successfully.");
    } catch (err: any) {
      setProfileMsg(err.response?.data?.message || "Update failed.");
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/auth/addresses", addrForm);
      await refreshProfile();
      setAddrForm({ ...addrForm, street: "", city: "", postalCode: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAddress = async (id?: string) => {
    if (!id) return;
    await api.delete(`/auth/addresses/${id}`);
    await refreshProfile();
  };

  const wishlistProducts = (user?.wishlist || []).filter(
    (item): item is Product => typeof item === "object"
  );

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B8860B] font-semibold">
              Patron Account
            </p>
            <h1 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
              Welcome, {user?.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              logoutCustomer();
              navigate("/");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E6DDD0] bg-white text-sm font-medium text-[#2C1E16] hover:border-red-300 hover:text-red-700"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: "orders", label: "Order History", icon: Package },
            { id: "addresses", label: "Delivery Addresses", icon: MapPin },
            { id: "wishlist", label: "Wishlist", icon: Heart },
            { id: "profile", label: "Profile & Password", icon: UserIcon },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTab(t.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-[#2C1E16] text-white"
                  : "bg-white border border-[#E6DDD0] text-[#2C1E16] hover:border-[#B8860B]"
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Orders */}
        {tab === "orders" && (
          <div className="space-y-4">
            {loadingOrders ? (
              <div className="h-40 bg-[#EFE9DF] rounded-xl animate-pulse" />
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E6DDD0] p-10 text-center space-y-3">
                <p className="text-[#6E5D53]">You have not placed any fabric orders yet.</p>
                <Link
                  to="/shop"
                  className="inline-block px-6 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord._id}
                  className="bg-white rounded-xl border border-[#E6DDD0] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#FAF7F2]">
                    <div>
                      <span className="font-mono font-bold text-[#2C1E16]">{ord.orderNumber}</span>
                      <span className="text-xs text-[#6E5D53] ml-3">
                        {new Date(ord.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#EFE9DF] text-[#2C1E16] text-xs font-semibold">
                        {ord.status}
                      </span>
                      <Link
                        to={`/track-order?order=${ord.orderNumber}`}
                        className="text-xs font-semibold text-[#B8860B] hover:underline"
                      >
                        Track
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-[#2C1E16]">
                          {item.name} ({item.color}) &times; {formatMeters(item.meters)}
                        </span>
                        <span className="font-semibold text-[#2C1E16]">
                          {formatPKR(item.lineTotal)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#FAF7F2] flex justify-between text-sm font-bold text-[#2C1E16]">
                    <span>Payment: {ord.paymentMethod}</span>
                    <span>Total: {formatPKR(ord.totalAmount)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Addresses */}
        {tab === "addresses" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {user?.addresses?.length ? (
                user.addresses.map((addr) => (
                  <div
                    key={addr._id}
                    className="bg-white rounded-xl border border-[#E6DDD0] p-5 flex justify-between items-start"
                  >
                    <div className="space-y-1 text-sm">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B8860B]">
                        {addr.label}
                      </span>
                      <p className="font-semibold text-[#2C1E16]">{addr.fullName}</p>
                      <p className="text-[#6E5D53]">{addr.street}</p>
                      <p className="text-[#6E5D53]">
                        {addr.city}, {addr.province} {addr.postalCode}
                      </p>
                      <p className="text-[#6E5D53]">{addr.phone}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteAddress(addr._id)}
                      className="p-2 text-[#6E5D53] hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-xl border border-[#E6DDD0] p-8 text-sm text-[#6E5D53]">
                  No saved delivery addresses yet.
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E6DDD0] p-6">
              <h2 className="font-serif-display text-xl font-semibold text-[#2C1E16] mb-4">
                Add New Address
              </h2>
              <form onSubmit={handleAddAddress} className="space-y-3">
                <input
                  type="text"
                  placeholder="Label (Home, Office, Tailor)"
                  value={addrForm.label}
                  onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={addrForm.fullName}
                  onChange={(e) => setAddrForm({ ...addrForm, fullName: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone"
                  value={addrForm.phone}
                  onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address"
                  value={addrForm.street}
                  onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={addrForm.city}
                    onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                    className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Province"
                    value={addrForm.province}
                    onChange={(e) => setAddrForm({ ...addrForm, province: e.target.value })}
                    className="px-3.5 py-2 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
                >
                  Save Address
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Wishlist */}
        {tab === "wishlist" && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E6DDD0] p-10 text-center space-y-3">
                <p className="text-[#6E5D53]">Your wishlist is empty.</p>
                <Link
                  to="/shop"
                  className="inline-block px-6 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
                >
                  Discover Fabrics
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistProducts.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile */}
        {tab === "profile" && (
          <div className="max-w-lg bg-white rounded-2xl border border-[#E6DDD0] p-6 sm:p-8">
            <h2 className="font-serif-display text-xl font-semibold text-[#2C1E16] mb-4">
              Update Account Information
            </h2>
            {profileMsg && (
              <div className="mb-4 p-3 rounded-lg bg-[#EFE9DF] text-xs text-[#2C1E16]">
                {profileMsg}
              </div>
            )}
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>
              <div className="pt-2 border-t border-[#FAF7F2]">
                <p className="text-xs font-semibold text-[#6E5D53] mb-2">
                  Change Password (optional)
                </p>
                <div className="space-y-3">
                  <input
                    type="password"
                    placeholder="Current Password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                  <input
                    type="password"
                    placeholder="New Password (min 6 chars)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-7 py-2.5 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;
