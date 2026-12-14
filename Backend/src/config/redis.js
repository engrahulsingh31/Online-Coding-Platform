
let redisClient = {
  isOpen: false,
  isReady: false,
  async connect() {
    throw new Error("redis package is not installed");
  },
  async exists() {
    return 0;
  },
  async set() {},
  async expireAt() {},
};

try {
  const { createClient } = require("redis");

  redisClient = createClient({
    username: process.env.REDIS_USERNAME || "default",
    password: process.env.REDIS_PASS,
    disableOfflineQueue: true,
    socket: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
      connectTimeout: 10000,
      reconnectStrategy: (retries) => {
        if (retries > 5) return false;
        return Math.min(retries * 1000, 5000);
      },
    },
  });

  redisClient.on("error", (err) => {
    console.warn("Redis connection error:", err.message);
  });

  redisClient.on("connect", () => {
    console.log("Redis connecting...");
  });

  redisClient.on("ready", () => {
    console.log("Redis connected and ready");
  });

  redisClient.on("reconnecting", () => {
    console.log("Redis reconnecting...");
  });

} catch (err) {
  console.warn("Redis module unavailable:", err.message);
}

redisClient.isTokenBlocked = async (token) => {
  if (!token || !redisClient.isOpen || !redisClient.isReady) {
    return false;
  }

  try {
    const exists = await redisClient.exists(`token:${token}`);
    return Boolean(exists);
  } catch (err) {
    console.warn("Redis blocklist check failed:", err.message);
    return false;
  }
};

redisClient.blockToken = async (token, exp) => {
  if (!token || !redisClient.isOpen || !redisClient.isReady) {
    return;
  }

  try {
    await redisClient.set(`token:${token}`, "Blocked");

    if (exp) {
      await redisClient.expireAt(`token:${token}`, exp);
    }
  } catch (err) {
    console.warn("Redis blocklist write failed:", err.message);
  }
};

module.exports = redisClient;
