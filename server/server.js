const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const contactRoutes = require("./routes/contactRoutes");
app.use("/api/contacts", contactRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Zyra backend is running 🚀");
});

// MongoDB connection
mongoose
    .connect(process.env.MONGO_URI || "mongodb://localhost:27017/zyra")
    .then(() => {
        console.log("✅ Connected to MongoDB");
        app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error("❌ MongoDB connection failed:", err);
        process.exit(1); // Optional: Exit if DB connection fails
    });

const alertRoutes = require("./routes/alertRoutes");
app.use("/api/alerts", alertRoutes);

//for volunteers
const volunteerRoutes = require("./routes/volunteerRoutes");
app.use("/api/volunteer", volunteerRoutes);