const mongoose = require("mongoose");
const Contact = require("../models/Contact");
const { Client, Account } = require("appwrite");

const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1") // Your Appwrite endpoint
    .setProject("6898e3b000381aef24fd"); // Your Appwrite project ID

const account = new Account(client);

const verifyAppwriteUser = async (req) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) throw new Error("No token provided");

        client.setJWT(token); // Set token for Appwrite client
        const user = await account.get();
        return user.$id; // This is Appwrite's userId
    } catch (error) {
        console.error("❌ Appwrite authentication failed:", error.message);
        return null;
    }
};

const addContact = async (req, res) => {
    try {
        const userId = await verifyAppwriteUser(req);
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        console.log("📥 Received contact data:", req.body);
        const { name, relation, phone } = req.body;

        const newContact = new Contact({ name, relation, phone, userId });
        const savedContact = await newContact.save();

        res.status(201).json(savedContact);
    } catch (error) {
        res.status(500).json({ message: "Error saving contact", error });
    }
};

const getContacts = async (req, res) => {
    try {
        const userId = await verifyAppwriteUser(req);
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const contacts = await Contact.find({ userId });
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: "Error fetching contacts", error });
    }
};

const deleteContact = async (req, res) => {
    try {
        const userId = await verifyAppwriteUser(req);
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const { contactId } = req.params;
        const deletedContact = await Contact.findOneAndDelete({
            _id: contactId,
            userId
        });

        if (!deletedContact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.status(200).json({ message: "Contact deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addContact,
    getContacts,
    deleteContact
};
