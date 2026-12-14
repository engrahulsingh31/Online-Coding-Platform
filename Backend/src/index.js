const express = require("express");
require("dotenv").config();
const main = require("./config/db");
const cookieparser = require("cookie-parser");
const authrouter = require("./routes/userauth");
const redisClient = require("./config/redis");
const problemrouter = require("./routes/ProblemCreator");
const submitrouter = require("./routes/submit");
const airouter = require("./routes/aiChatting");
const videoRouter = require("./routes/videoCreator");
const { seedProblems } = require("./seeds/seedProblems");
const cors = require("cors");

const app = express();
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(cookieparser());
app.use("/user", authrouter);
app.use("/problem", problemrouter);
app.use("/submission", submitrouter);
app.use("/ai", airouter);
app.use("/video", videoRouter);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

const initializeConnection = async () => {
  try {
    await main();
    console.log("db connected");

    // Drop legacy unique index on problemSolved array if it exists from earlier schema versions
    const User = require("./models/user");
    await User.collection.dropIndex("problemSolved_1").catch(() => {});

    try {
      const seedRes = await seedProblems();
      if (seedRes.inserted > 0) {
        console.log(`Seeded ${seedRes.inserted} DSA problems (total catalog: ${seedRes.totalCatalog})`);
      }
    } catch (seedErr) {
      console.error("Auto-seed warning:", seedErr.message);
    }

    try {
      await redisClient.connect();
      console.log("redis connected");
    } catch (err) {
      console.log("Redis connection failed, continuing without token blocklist: " + err.message);
    }

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log("Server listening at port Number :" + port);
    });
  } catch (err) {
    console.log("error:" + err);
  }
};

initializeConnection();
