import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const ProtectedAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { admin } = useAuth();
  const token = localStorage.getItem("zl_admin_token");
  if (!admin && !token) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

export const ProtectedUserRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const token = localStorage.getItem("zl_user_token");
  if (!user && !token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};
