const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    relation: { type: String },
    phone: { type: String, required: true },
    userId: { type: String, required: true },
});
module.exports = mongoose.models.Contact || mongoose.model('Contact', contactSchema, "contacts");


// module.exports = mongoose.model("Contact", contactSchema, "contacts");

