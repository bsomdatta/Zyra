const express = require("express");
const router = express.Router();
const {
    addContact,
    getContacts,
    deleteContact
} = require("../controllers/contactController");

const authMiddleware = require("../middleware/authMiddleware"); // 👈 authentication check

// Routes (protected)
router.post("/", authMiddleware, addContact);
router.get("/", authMiddleware, getContacts);
router.delete("/:contactId", authMiddleware, deleteContact);

module.exports = router;
