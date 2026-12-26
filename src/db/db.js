const mongoose = require('mongoose');

async function connectDB() {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error("MONGO_URI is not defined in the environment variables");
    }

    try {
        await mongoose.connect(mongoUri);
        console.log("MongoDB Connected");
    } catch (err) {
        console.log("MongoDB Connection error: ", err);
        throw err;
    }
}

module.exports = connectDB;