const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis");

const adminmiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ error: "Authentication token is missing" });
    }

    const payload = jwt.verify(token, process.env.JWT_KEY);
    const { _id, role } = payload;

    if (!_id) {
      return res.status(401).json({ error: "Invalid authentication token" });
    }

    if (role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }

    const result = await User.findById(_id);
    if (!result || result.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }

    if (await redisClient.isTokenBlocked(token)) {
      return res.status(401).json({ error: "Token has been revoked" });
    }

    req.result = result;
    next();
  } catch (err) {
    console.error("Admin token validation failed:", err.message);
    return res.status(401).json({ error: err.message });
  }
};

module.exports = adminmiddleware;
