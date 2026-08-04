import jwt from "jsonwebtoken";
import Admin from "../models/Admin.model.js";

export const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      // authHeader looks like: "Bearer eyJhbGciOi..."
      // we only want the token part, after "Bearer "
      token = authHeader.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the admin's info to the request, minus the password,
      // so later route handlers know who's making the request
      req.admin = await Admin.findById(decoded.id).select("-password");

      next(); // token is valid, let the request continue
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, invalid token" });
    }
  } else {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }
};