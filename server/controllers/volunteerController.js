const { Client, Account } = require("node-appwrite");
const crypto = require("crypto");
const Volunteer = require("../models/volunteer"); // MongoDB model

// Initialize Appwrite client
const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const account = new Account(client);

// Generate V-prefixed volunteer ID
const generateVolunteerId = () => "V" + crypto.randomBytes(8).toString("hex");

// ------------------ SIGNUP ------------------
exports.signup = async (req, res) => {
    try {
        const { name, email, phone, aadhar, password, lat, lng } = req.body;
        if (!name || !email || !phone || !aadhar || !password) {
            return res.status(400).json({ error: "All fields are required" });
        }

        let authUser;
        try {
            authUser = await account.create("unique()", email, password, name);
        } catch (err) {
            return res.status(400).json({ error: err.message || "Appwrite signup failed" });
        }

        const volunteerId = generateVolunteerId();
        let volunteer;
        try {
            volunteer = await Volunteer.create({
                volunteerId,
                authUserId: authUser.$id,
                name,
                email,
                phone,
                aadhar,
                lat: lat || null,
                lng: lng || null,
                available: true,
                assignedRequest: null,
                lastActive: new Date(),
            });
        } catch (err) {
            return res.status(500).json({ error: err.message || "MongoDB save failed" });
        }

        return res.json({ success: true, volunteer, authUserId: authUser.$id });
    } catch (err) {
        console.error("Signup error:", err);
        return res.status(500).json({ error: err.message || "Internal server error" });
    }
};

// ------------------ LOGIN ------------------
exports.login = async (req, res) => {
    try {
        const { identifier, password } = req.body;
        if (!identifier || !password) {
            return res.status(400).json({ error: "Identifier and password required" });
        }

        let emailToLogin = identifier;
        if (/^\d{10}$/.test(identifier)) {
            const volunteer = await Volunteer.findOne({ phone: identifier });
            if (!volunteer) return res.status(404).json({ error: "Phone not found" });
            emailToLogin = volunteer.email;
        }

        try {
            await account.createSession(emailToLogin, password);
        } catch (err) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const volunteer = await Volunteer.findOne({ email: emailToLogin });
        if (!volunteer) return res.status(404).json({ error: "Volunteer not found" });

        return res.json({ success: true, volunteer });
    } catch (err) {
        console.error("Login error:", err);
        return res.status(500).json({ error: err.message || "Internal server error" });
    }
};

// ------------------ GET CURRENT VOLUNTEER ------------------
exports.getCurrentVolunteer = async (req, res) => {
    try {
        let user;
        try {
            user = await account.get();
        } catch (err) {
            return res.status(401).json({ error: "Unauthorized or session expired" });
        }

        const volunteer = await Volunteer.findOne({ authUserId: user.$id });
        if (!volunteer) return res.status(404).json({ error: "Volunteer not found" });

        return res.json({ success: true, volunteer });
    } catch (err) {
        console.error("Get current volunteer error:", err);
        return res.status(500).json({ error: err.message || "Internal server error" });
    }
};
