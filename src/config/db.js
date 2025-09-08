require('dotenv').config();

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT || '27017';
const DB_NAME = process.env.DB_NAME || 'octodock';
const DB_USER = process.env.DB_USER;
const DB_PASS = process.env.DB_PASS;

// Build MongoDB URI securely, supporting authentication if credentials are provided
function buildMongoUri() {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }
  const authPart = DB_USER && DB_PASS ? `${encodeURIComponent(DB_USER)}:${encodeURIComponent(DB_PASS)}@` : '';
  return `mongodb://${authPart}${DB_HOST}:${DB_PORT}/${DB_NAME}?retryWrites=true&w=majority`;
}

/**
 * Connects to the MongoDB database using Mongoose.
 * Exits the process if the connection fails to avoid undefined behaviour.
 */
async function connect() {
  const mongoose = require('mongoose');
  try {
    await mongoose.connect(buildMongoUri(), {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Database connection established');
  } catch (error) {
    console.error('❌ Database connection error:', error);
    // In production, it's safer to terminate the process on DB connection failure
    process.exit(1);
  }
}

module.exports = {
  connect,
  getUri: buildMongoUri,
};
