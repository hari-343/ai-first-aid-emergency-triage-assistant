// utils/generateToken.js
// Generates a signed JWT for a given user ID

const jwt = require("jsonwebtoken");

/**
 * Creates a JWT that expires based on JWT_EXPIRE env variable
 * @param {string} id - MongoDB user _id
 * @returns {string} signed JWT
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

module.exports = generateToken;
