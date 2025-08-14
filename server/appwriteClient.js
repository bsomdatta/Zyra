const { Client, Account, Databases, Query } = require("node-appwrite");
const crypto = require("crypto");

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY); // server-side key

const account = new Account(client);
const databases = new Databases(client);

const generateVolunteerId = () => "V" + crypto.randomBytes(8).toString("hex");

module.exports = { client, account, databases, Query, generateVolunteerId };
