const express = require("express");
const authrouter = express.Router();
const {
  register,
  login,
  logout,
  adminRegister,
  getProfile,
  deleteProfile,
  googleAuthStatus,
  googleAuthStart,
  googleAuthCallback,
} = require("../controllers/userauthent");
const usermiddleware = require("../middleware/usermiddleware");
const adminmiddleware = require("../middleware/adminmiddleware");

authrouter.post("/register", register);
authrouter.post("/admin/register", adminmiddleware, adminRegister);
authrouter.post("/login", login);
authrouter.post("/logout", usermiddleware, logout);
authrouter.get("/profile", usermiddleware, getProfile);
authrouter.delete("/deleteprofile", usermiddleware, deleteProfile);

authrouter.get("/google/status", googleAuthStatus);
authrouter.get("/google", googleAuthStart);
authrouter.get("/google/callback", googleAuthCallback);

authrouter.get("/check", usermiddleware, (req, res) => {
  const reply = {
    firstName: req.result.firstName,
    lastName: req.result.lastName || "",
    emailId: req.result.emailId,
    _id: req.result._id,
    role: req.result.role,
    avatar: req.result.avatar || "",
    authProvider: req.result.authProvider || "local",
    problemSolved: req.result.problemSolved || [],
  };
  res.status(200).json({
    user: reply,
    message: "valid User",
  });
});

module.exports = authrouter;
