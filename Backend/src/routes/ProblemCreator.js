const express = require("express");
const problemrouter = express.Router();
const {
  createProblem,
  updateProblem,
  deleteProblem,
  getProblembyid,
  getAdminProblemById,
  getAllproblem,
  getTopicSummary,
  problemSolvedbyuser,
  submittedProblem,
} = require("../controllers/userProblem");
const adminmiddleware = require("../middleware/adminmiddleware");
const usermiddleware = require("../middleware/usermiddleware");
const optionalUserMiddleware = require("../middleware/optionalUserMiddleware");

problemrouter.post("/create", adminmiddleware, createProblem);
problemrouter.put("/update/:id", adminmiddleware, updateProblem);
problemrouter.delete("/delete/:id", adminmiddleware, deleteProblem);
problemrouter.get("/admin/problemById/:id", adminmiddleware, getAdminProblemById);

// Publicly browsable endpoints (guests can browse & write code; video URLs gated inside controller)
problemrouter.get("/problemById/:id", optionalUserMiddleware, getProblembyid);
problemrouter.get("/getAllproblem", optionalUserMiddleware, getAllproblem);
problemrouter.get("/topics", optionalUserMiddleware, getTopicSummary);

// Authenticated-only user progress & submission history
problemrouter.get("/problemSolvedbyuser", usermiddleware, problemSolvedbyuser);
problemrouter.get("/submittedProblem/:pid", usermiddleware, submittedProblem);

module.exports = problemrouter;
