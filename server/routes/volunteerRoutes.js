const express = require("express");
const router = express.Router();
const {
    signup,
    login,
    getCurrentVolunteer,
} = require("../controllers/volunteerController");

// Signup route
router.post("/signup", signup);

// Login route
router.post("/login", login);

// Get current logged-in volunteer
router.get("/me", getCurrentVolunteer);

module.exports = router;
