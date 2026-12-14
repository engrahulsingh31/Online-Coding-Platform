const mongoose = require("mongoose");
const crypto = require("crypto");
const redisClient = require("../config/redis");
const User = require("../models/user");
const Submission = require("../models/submission");
const Problem = require("../models/Problem");
const validate = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: false,
  sameSite: "Lax",
  maxAge: 1000 * 60 * 60 * 24, // 24 hours
};

const ALLOWED_FRONTEND_ORIGINS = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
  ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL.replace(/\/+$/, "")] : []),
]);

const sanitizeRedirectPath = (value) => {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }
  return value;
};

const resolveFrontendOrigin = (candidate) => {
  if (typeof candidate === "string") {
    const normalized = candidate.replace(/\/+$/, "");
    if (ALLOWED_FRONTEND_ORIGINS.has(normalized)) {
      return normalized;
    }
  }
  return (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");
};

const signOAuthState = (payload) => {
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", process.env.JWT_KEY).update(data).digest("base64url");
  return `${data}.${sig}`;
};

const verifyOAuthState = (stateStr) => {
  if (typeof stateStr !== "string" || !stateStr.includes(".")) return null;
  const [data, sig] = stateStr.split(".");
  if (!data || !sig) return null;

  const expected = crypto
    .createHmac("sha256", process.env.JWT_KEY)
    .update(data)
    .digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (!parsed?.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
};

const issueAuthCookie = (res, user) => {
  const token = jwt.sign(
    { _id: user._id, emailId: user.emailId, role: user.role },
    process.env.JWT_KEY,
    { expiresIn: "24h" }
  );
  res.cookie("token", token, COOKIE_OPTIONS);
  return token;
};

const buildValidFirstName = (givenName, fullName, email) => {
  const candidate = (givenName || fullName?.split(/\s+/)[0] || email.split("@")[0] || "AceUser")
    .trim()
    .slice(0, 20);
  if (candidate.length >= 3) return candidate;
  return `${candidate}User`.slice(0, 20);
};

const formatUserReply = (user) => ({
  firstName: user.firstName,
  lastName: user.lastName || "",
  emailId: user.emailId,
  _id: user._id,
  role: user.role,
  avatar: user.avatar || "",
  authProvider: user.authProvider || "local",
  problemSolved: user.problemSolved || [],
  createdAt: user.createdAt,
});

const register = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        message: "Database is not connected. Please ensure MongoDB is running and try again.",
      });
    }

    validate(req.body);

    const { firstName, lastName, emailId, password } = req.body;
    const normalizedEmail = emailId.trim().toLowerCase();

    const existingUser = await User.findOne({ emailId: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName: firstName.trim(),
      ...(lastName ? { lastName: lastName.trim() } : {}),
      emailId: normalizedEmail,
      password: hashedPassword,
      role: "user",
    });

    issueAuthCookie(res, user);

    res.status(201).json({
      user: formatUserReply(user),
      message: "Registered successfully",
    });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(400).json({ message: err.message || "Registration failed" });
  }
};

const login = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        message: "Database is not connected. Please ensure MongoDB is running and try again.",
      });
    }

    const { emailId, password } = req.body;

    if (!emailId || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ emailId: emailId.trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.password) {
      return res.status(401).json({
        message: "This account uses Google Sign-In. Please click 'Continue with Google' to sign in.",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    issueAuthCookie(res, user);

    res.status(200).json({
      user: formatUserReply(user),
      message: "Logged in successfully",
    });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: err.message || "Login failed" });
  }
};

const logout = async (req, res) => {
  try {
    const { token } = req.cookies;
    const payload = token ? jwt.decode(token) : null;

    if (token && payload) {
      await redisClient.blockToken(token, payload.exp);
    }

    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "Lax",
      secure: false,
    });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(503).json({ message: "Error logging out: " + err.message });
  }
};

const adminRegister = async (req, res) => {
  try {
    validate(req.body);
    const { firstName, emailId, password, role } = req.body;
    const normalizedEmail = emailId.trim().toLowerCase();

    const existing = await User.findOne({ emailId: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName: firstName.trim(),
      emailId: normalizedEmail,
      password: hashedPassword,
      role: role === "admin" ? "admin" : "user",
    });

    res.status(201).json({
      user: formatUserReply(user),
      message: "User registered successfully",
    });
  } catch (err) {
    res.status(400).json({ message: err.message || "Admin registration failed" });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.result._id;
    const user = await User.findById(userId)
      .select("-password")
      .populate({
        path: "problemSolved",
        select: "_id problemNumber title difficulty tags",
      })
      .lean();

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const [recentSubmissions, totalSubmissions, acceptedSubmissions, totalProblemsByTopic, totalProblemsByDifficulty] =
      await Promise.all([
        Submission.find({ userId })
          .sort({ createdAt: -1 })
          .limit(25)
          .populate({ path: "problemId", select: "_id problemNumber title difficulty tags" })
          .lean(),
        Submission.countDocuments({ userId }),
        Submission.countDocuments({ userId, status: "accepted" }),
        Problem.aggregate([{ $group: { _id: "$tags", count: { $sum: 1 } } }]),
        Problem.aggregate([{ $group: { _id: "$difficulty", count: { $sum: 1 } } }]),
      ]);

    res.status(200).json({
      user,
      stats: {
        totalSolved: user.problemSolved?.length || 0,
        totalSubmissions,
        acceptedSubmissions,
        acceptanceRate:
          totalSubmissions > 0
            ? Math.round((acceptedSubmissions / totalSubmissions) * 100)
            : 0,
        byTopic: totalProblemsByTopic,
        byDifficulty: totalProblemsByDifficulty,
      },
      recentSubmissions,
    });
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ message: "Failed to load profile" });
  }
};

const deleteProfile = async (req, res) => {
  try {
    const userId = req.result._id;
    await User.findByIdAndDelete(userId);
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "Lax",
      secure: false,
    });
    res.status(200).json({ message: "Account deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const googleAuthStatus = (_req, res) => {
  const enabled = Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
  res.status(200).json({ enabled });
};

const googleAuthStart = (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const from = sanitizeRedirectPath(req.query.from);

  let originCandidate = typeof req.query.origin === "string" ? req.query.origin : "";
  if (!originCandidate && req.get("referer")) {
    try {
      originCandidate = new URL(req.get("referer")).origin;
    } catch {
      originCandidate = "";
    }
  }
  const frontendOrigin = resolveFrontendOrigin(originCandidate);

  if (!clientId || !clientSecret) {
    const msg = encodeURIComponent(
      "Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Backend/.env."
    );
    return res.redirect(`${frontendOrigin}/login?oauth_error=${msg}`);
  }

  const callbackUrl =
    process.env.GOOGLE_CALLBACK_URL?.trim() ||
    `${req.protocol}://${req.get("host")}/user/google/callback`;

  const state = signOAuthState({
    nonce: crypto.randomBytes(12).toString("hex"),
    from,
    frontendOrigin,
    exp: Date.now() + 10 * 60 * 1000,
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: callbackUrl,
    response_type: "code",
    scope: "openid email profile",
    access_type: "online",
    prompt: "select_account",
    state,
  });

  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
};

const googleAuthCallback = async (req, res) => {
  const stateData = verifyOAuthState(req.query.state);
  const frontendOrigin = resolveFrontendOrigin(stateData?.frontendOrigin);
  const redirectWithError = (message) =>
    res.redirect(`${frontendOrigin}/login?oauth_error=${encodeURIComponent(message)}`);

  try {
    if (req.query.error) {
      return redirectWithError(
        req.query.error === "access_denied"
          ? "Google sign-in was cancelled."
          : `Google sign-in failed: ${req.query.error}`
      );
    }

    if (!stateData) {
      return redirectWithError("Google sign-in session expired. Please try again.");
    }

    const code = req.query.code;
    if (!code || typeof code !== "string") {
      return redirectWithError("Missing authorization code from Google.");
    }

    if (mongoose.connection.readyState !== 1) {
      return redirectWithError("Database is not connected. Please start the database and retry.");
    }

    const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
    if (!clientId || !clientSecret) {
      return redirectWithError("Google OAuth credentials are missing on the server.");
    }

    const callbackUrl =
      process.env.GOOGLE_CALLBACK_URL?.trim() ||
      `${req.protocol}://${req.get("host")}/user/google/callback`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: callbackUrl,
        grant_type: "authorization_code",
      }),
    });

    const tokenJson = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || (!tokenJson.id_token && !tokenJson.access_token)) {
      console.error("Google token exchange failed:", tokenJson);
      return redirectWithError(
        tokenJson.error_description || "Failed to exchange Google authorization code."
      );
    }

    let profile = null;
    if (tokenJson.id_token) {
      const infoRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(tokenJson.id_token)}`
      );
      const infoJson = await infoRes.json().catch(() => ({}));
      if (infoRes.ok && infoJson.aud === clientId && infoJson.email) {
        profile = infoJson;
      }
    }

    if (!profile && tokenJson.access_token) {
      const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      });
      const userJson = await userRes.json().catch(() => ({}));
      if (userRes.ok && userJson.email) {
        profile = userJson;
      }
    }

    if (!profile || !profile.email) {
      return redirectWithError("Could not retrieve your verified email from Google.");
    }

    if (profile.email_verified === false || profile.email_verified === "false") {
      return redirectWithError("Your Google email address is not verified.");
    }

    const normalizedEmail = profile.email.trim().toLowerCase();
    const googleId = String(profile.sub || "");
    const avatar = typeof profile.picture === "string" ? profile.picture : "";

    let user = await User.findOne({
      $or: [
        ...(googleId ? [{ googleId }] : []),
        { emailId: normalizedEmail },
      ],
    });

    if (user) {
      let dirty = false;
      if (googleId && !user.googleId) {
        user.googleId = googleId;
        dirty = true;
      }
      if (avatar && user.avatar !== avatar) {
        user.avatar = avatar;
        dirty = true;
      }
      if (dirty) await user.save();
    } else {
      const firstName = buildValidFirstName(profile.given_name, profile.name, normalizedEmail);
      const rawLastName = (profile.family_name || "").trim();
      const validLastName =
        rawLastName.length >= 3 && rawLastName.length <= 20 ? rawLastName : undefined;

      user = await User.create({
        firstName,
        ...(validLastName ? { lastName: validLastName } : {}),
        emailId: normalizedEmail,
        role: "user",
        googleId: googleId || undefined,
        avatar,
        authProvider: "google",
      });
    }

    issueAuthCookie(res, user);
    return res.redirect(`${frontendOrigin}${sanitizeRedirectPath(stateData.from)}`);
  } catch (err) {
    console.error("Google OAuth callback error:", err);
    return redirectWithError("Google authentication failed. Please try again.");
  }
};

module.exports = {
  register,
  login,
  logout,
  adminRegister,
  getProfile,
  deleteProfile,
  googleAuthStatus,
  googleAuthStart,
  googleAuthCallback,
};
