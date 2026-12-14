const express = require("express");
const submitrouter = express.Router();
const usermiddleware = require("../middleware/usermiddleware");
const optionalUserMiddleware = require("../middleware/optionalUserMiddleware");
const { submitcode, runcode } = require("../controllers/usersubmission");

// Submit requires authentication; Run is available to guests & authenticated users
submitrouter.post("/submit/:id", usermiddleware, submitcode);
submitrouter.post("/run/:id", optionalUserMiddleware, runcode);

module.exports = submitrouter;
