import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const AdminLogin: React.FC = () => {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginAdmin(email, password);
      navigate("/admin/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid admin credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2C1E16] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#2C1E16] text-[#D4AF37] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-serif-display text-2xl font-semibold text-[#2C1E16]">
            Zari &amp; Loom Admin Portal
          </h1>
          <p className="text-xs text-[#6E5D53]">
            Sign in to manage fabrics, inventory, orders, and customers.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Admin Email</label>
            <input
              type="email"
              required
              placeholder="owner@brothersclothes.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white text-sm font-semibold transition-colors"
          >
            {loading ? "Signing In..." : "Access Dashboard"}
          </button>
        </form>

        <div className="text-center">
          <Link to="/" className="text-xs text-[#B8860B] hover:underline">
            &larr; Return to Public Storefront
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
