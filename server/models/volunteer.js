const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema({
    volunteerId: { type: String, required: true, unique: true },
    authUserId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    aadhar: { type: String, required: true },
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
    available: { type: Boolean, default: true },
    assignedRequest: { type: String, default: null },
    lastActive: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Volunteer", volunteerSchema);
