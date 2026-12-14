const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis");

const optionalUserMiddleware = async (req, _res, next) => {
  try {
    const { token } = req.cookies || {};
    if (!token) {
      req.result = null;
      return next();
    }

    const payload = jwt.verify(token, process.env.JWT_KEY);
    if (!payload?._id) {
      req.result = null;
      return next();
    }

    if (await redisClient.isTokenBlocked(token)) {
      req.result = null;
      return next();
    }

    const user = await User.findById(payload._id);
    req.result = user || null;
  } catch (_err) {
    req.result = null;
  }
  next();
};

module.exports = optionalUserMiddleware;
