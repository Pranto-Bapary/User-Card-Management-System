// databaseconnection.js
require("dotenv").config(); // load env variables
const mongoose = require("mongoose");

const user = encodeURIComponent(process.env.MONGODB_USER);
const pass = encodeURIComponent(process.env.MONGODB_PASS);
const cluster = process.env.MONGODB_CLUSTER;
const db = process.env.MONGODB_DB;
const options = process.env.MONGODB_OPTIONS || "";

const uri = `mongodb+srv://${user}:${pass}@${cluster}/${db}${options}`;

const dbConnection = async () => {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Database connected successfully.");
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
};

module.exports = { dbConnection };
