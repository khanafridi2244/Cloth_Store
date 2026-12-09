import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";

export const Login: React.FC = () => {
  const { loginCustomer } = useAuth();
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
      await loginCustomer(email, password);
      navigate("/account");
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl border border-[#E6DDD0] p-8 max-w-md w-full space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B8860B] font-semibold">
            Welcome Back
          </p>
          <h1 className="font-serif-display text-3xl font-semibold text-[#2C1E16] mt-1">
            Customer Sign In
          </h1>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#6E5D53] block mb-1">Email</label>
            <input
              type="email"
              required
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
          <div className="text-right">
            <Link to="/forgot-password" className="text-xs text-[#B8860B] hover:underline">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white text-sm font-semibold transition-colors"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-[#6E5D53]">
          New to Brother Fabrics?{" "}
          <Link to="/register" className="text-[#B8860B] font-semibold hover:underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export const Register: React.FC = () => {
  const { registerCustomer } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await registerCustomer(name, email, password, phone);
      navigate("/account");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl border border-[#E6DDD0] p-8 max-w-md w-full space-y-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B8860B] font-semibold">
            Join Brother Fabrics
          </p>
          <h1 className="font-serif-display text-3xl font-semibold text-[#2C1E16] mt-1">
            Create Customer Account
          </h1>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
          />
          <input
            type="tel"
            placeholder="Phone / WhatsApp (+92 300 ...)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white text-sm font-semibold transition-colors"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-[#6E5D53]">
          Already have an account?{" "}
          <Link to="/login" className="text-[#B8860B] font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMsg(
        data.resetCode
          ? `${data.message} Demo Reset Code: ${data.resetCode}`
          : data.message
      );
      setStep(2);
    } catch (error: any) {
      setErr(error.response?.data?.message || "Failed to send reset code");
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    try {
      await api.post("/auth/reset-password", { email, resetCode, newPassword });
      navigate("/login");
    } catch (error: any) {
      setErr(error.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl border border-[#E6DDD0] p-8 max-w-md w-full space-y-5">
        <h1 className="font-serif-display text-2xl font-semibold text-[#2C1E16] text-center">
          Reset Password
        </h1>
        {msg && <div className="p-3 rounded-lg bg-[#EFE9DF] text-xs text-[#2C1E16]">{msg}</div>}
        {err && <div className="p-3 rounded-lg bg-red-50 text-xs text-red-700">{err}</div>}

        {step === 1 ? (
          <form onSubmit={handleRequest} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Enter your account email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#2C1E16] text-white text-sm font-semibold"
            >
              Send Reset Code
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <input
              type="text"
              required
              placeholder="6-digit Reset Code"
              value={resetCode}
              onChange={(e) => setResetCode(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#B8860B] text-white text-sm font-semibold"
            >
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
