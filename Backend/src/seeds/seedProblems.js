const bcrypt = require("bcrypt");
const Problem = require("../models/Problem");
const User = require("../models/user");
const ALL_PROBLEMS = require("./problemsData");

async function getOrCreateSystemAdmin() {
  let admin = await User.findOne({ role: "admin" });
  if (!admin) {
    const anyUser = await User.findOne({});
    if (anyUser) return anyUser;

    const hashedPassword = await bcrypt.hash(
      process.env.DEFAULT_ADMIN_PASSWORD || "Admin@12345",
      10
    );
    admin = await User.create({
      firstName: "Platform",
      lastName: "Admin",
      emailId: process.env.DEFAULT_ADMIN_EMAIL || "admin@acecode.dev",
      password: hashedPassword,
      role: "admin",
    });
  }
  return admin;
}

async function seedProblems({ forceUpdate = false } = {}) {
  const admin = await getOrCreateSystemAdmin();
  const existing = await Problem.find({}).select("_id title").lean();
  const existingTitles = new Set(existing.map((p) => p.title.trim().toLowerCase()));

  let inserted = 0;
  let updated = 0;

  for (const item of ALL_PROBLEMS) {
    const key = item.title.trim().toLowerCase();
    if (!existingTitles.has(key)) {
      await Problem.create({
        ...item,
        problemcreator: admin._id,
      });
      inserted++;
    } else if (forceUpdate) {
      await Problem.updateOne(
        { title: item.title },
        { $set: { ...item, problemcreator: admin._id } }
      );
      updated++;
    }
  }

  return {
    totalCatalog: ALL_PROBLEMS.length,
    inserted,
    updated,
    existingCount: existing.length,
  };
}

if (require.main === module) {
  require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
  const connectDB = require("../config/db");
  connectDB()
    .then(async () => {
      const result = await seedProblems({ forceUpdate: process.argv.includes("--force") });
      console.log("Seed complete:", result);
      process.exit(0);
    })
    .catch((err) => {
      console.error("Seed failed:", err);
      process.exit(1);
    });
}

module.exports = { seedProblems, ALL_PROBLEMS };
