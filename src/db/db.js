const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect("")
        .then(() => {
            console.log("MongoDB Connected");
        })
        .catch((err) => {
            console.log("MongoDB Connection error: ", err);
        })
}

module.exports = connectDB;