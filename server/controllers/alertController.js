// controllers/alertController.js
const Contact = require("../models/contact");
const twilio = require("twilio");

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

exports.sendAlert = async (req, res) => {
    try {
        const { userId, message } = req.body;

        // Validate input
        if (!userId || !message) {
            return res.status(400).json({ error: "userId and message are required" });
        }

        // Fetch all contacts for the user
        const contacts = await Contact.find({ userId });
        if (!contacts.length) {
            return res.status(404).json({ error: "No contacts found for this user" });
        }

        // Send WhatsApp message to each contact
        const results = await Promise.all(contacts.map(async (contact) => {
            try {
                // Ensure the number is in WhatsApp format: "whatsapp:+1234567890"
                const toNumber = contact.phone.startsWith("whatsapp:")
                    ? contact.phone
                    : `whatsapp:${contact.phone}`;

                console.log(`Sending to: ${toNumber}`);

                const msg = await client.messages.create({
                    from: process.env.TWILIO_WHATSAPP_NUMBER, // e.g., "whatsapp:+14155238886"
                    to: toNumber,
                    body: `🚨 Emergency Alert 🚨\n${message}`,
                });

                return { phone: contact.phone, status: "sent", sid: msg.sid };
            } catch (err) {
                console.error(`Failed to send to ${contact.phone}:`, err.message);
                return { phone: contact.phone, status: "failed", error: err.message };
            }
        }));

        return res.json({ success: true, results });

    } catch (err) {
        console.error("Error sending alert:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};
