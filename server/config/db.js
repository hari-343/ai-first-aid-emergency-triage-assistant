// config/db.js
// Handles the connection to MongoDB Atlas using Mongoose

const mongoose = require("mongoose");

/**
 * Connects to MongoDB using the URI defined in environment variables.
 * Exits the process if the connection fails, since the app cannot
 * function without a database connection.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Exit process with failure
    process.exit(1);
  }
};

module.exports = connectDB;
