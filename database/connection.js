const mongoose = require("mongoose");
const DB_URI = process.env.DB_URI;

const dbConnection = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("Database connected successfully");
  } catch (e) {
    console.log("Connection to database failed,", e.message);
  }
};

module.exports = dbConnection;
