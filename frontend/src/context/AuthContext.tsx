import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../api/client";
import type { User, Product } from "../types";

interface AuthContextType {
  user: User | null;
  admin: { _id: string; name: string; email: string; role: string } | null;
  loading: boolean;
  loginCustomer: (email: string, password: string) => Promise<User>;
  registerCustomer: (name: string, email: string, password: string, phone?: string) => Promise<User>;
  logoutCustomer: () => void;
  refreshProfile: () => Promise<void>;
  toggleWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  loginAdmin: (email: string, password: string) => Promise<void>;
  logoutAdmin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("zl_user");
    return raw ? JSON.parse(raw) : null;
  });

  const [admin, setAdmin] = useState<{ _id: string; name: string; email: string; role: string } | null>(() => {
    const raw = localStorage.getItem("zl_admin");
    return raw ? JSON.parse(raw) : null;
  });

  const [loading, setLoading] = useState(false);

  const refreshProfile = useCallback(async () => {
    const token = localStorage.getItem("zl_user_token");
    if (!token) return;
    try {
      const { data } = await api.get<User>("/auth/profile");
      setUser(data);
      localStorage.setItem("zl_user", JSON.stringify(data));
    } catch {
      localStorage.removeItem("zl_user_token");
      localStorage.removeItem("zl_user");
      setUser(null);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const loginCustomer = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data } = await api.post<User & { token: string }>("/auth/login", { email, password });
      localStorage.setItem("zl_user_token", data.token);
      localStorage.setItem("zl_user", JSON.stringify(data));
      setUser(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const registerCustomer = async (name: string, email: string, password: string, phone?: string) => {
    setLoading(true);
    try {
      const { data } = await api.post<User & { token: string }>("/auth/register", {
        name,
        email,
        password,
        phone,
      });
      localStorage.setItem("zl_user_token", data.token);
      localStorage.setItem("zl_user", JSON.stringify(data));
      setUser(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logoutCustomer = () => {
    localStorage.removeItem("zl_user_token");
    localStorage.removeItem("zl_user");
    setUser(null);
  };

  const toggleWishlist = async (productId: string) => {
    if (!localStorage.getItem("zl_user_token")) {
      throw new Error("AUTH_REQUIRED");
    }
    const { data } = await api.post<Product[]>(`/auth/wishlist/${productId}`);
    if (user) {
      const updated = { ...user, wishlist: data };
      setUser(updated);
      localStorage.setItem("zl_user", JSON.stringify(updated));
    }
  };

  const isInWishlist = (productId: string) => {
    if (!user?.wishlist) return false;
    return user.wishlist.some((item) =>
      typeof item === "string" ? item === productId : item._id === productId
    );
  };

  const loginAdmin = async (email: string, password: string) => {
    const { data } = await api.post("/admin/login", { email, password });
    localStorage.setItem("zl_admin_token", data.token);
    localStorage.setItem("zl_admin", JSON.stringify(data));
    setAdmin(data);
  };

  const logoutAdmin = () => {
    localStorage.removeItem("zl_admin_token");
    localStorage.removeItem("zl_admin");
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        loading,
        loginCustomer,
        registerCustomer,
        logoutCustomer,
        refreshProfile,
        toggleWishlist,
        isInWishlist,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
