const mongoose = require("mongoose");
require("dotenv").config();
const Contact = require("./models/contact");

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/zyra")
    .then(async () => {
        console.log("Connected to MongoDB");

        const contacts = await Contact.find();
        for (let c of contacts) {
            if (!c.phone.startsWith("+")) {
                c.phone = "+91" + c.phone;
                await c.save();
                console.log(`Updated ${c.name}: ${c.phone}`);
            }
        }

        console.log("All numbers updated!");
        process.exit(0);
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
