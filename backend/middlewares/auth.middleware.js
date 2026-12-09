import jwt from "jsonwebtoken";
import Admin from "../models/Admin.model.js";
import User from "../models/User.model.js";

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }
  return null;
};

export const protectUser = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ message: "Not authorized, please sign in" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    let user = await User.findById(decoded.id).select("-password");
    if (!user) {
      const admin = await Admin.findById(decoded.id).select("-password");
      if (admin) {
        user = { ...admin.toObject(), role: "admin" };
      }
    }
    if (!user || user.isActive === false) {
      return res.status(401).json({ message: "Account not found or inactive" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};

export const protectAdmin = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id).select("-password");
    if (admin) {
      req.admin = admin;
      req.user = { ...admin.toObject(), role: "admin" };
      return next();
    }
    const user = await User.findById(decoded.id).select("-password");
    if (user && user.role === "admin" && user.isActive !== false) {
      req.admin = user;
      req.user = user;
      return next();
    }
    return res.status(403).json({ message: "Admin access required" });
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};

export const protect = protectAdmin;

export const optionalAuth = async (req, res, next) => {
  const token = extractToken(req);
  if (!token) return next();
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (user && user.isActive !== false) {
      req.user = user;
    }
  } catch {
    // Ignore invalid optional token
  }
  next();
};
