// Import the Express framework
const express = require("express");
const path = require("path");

// Create an Express application instance
const app = express();

// Set the port for the server
const PORT = 3000;

// Define the message used by the API response
const MESSAGE = "Hello DevOps v2";

// Define one route: GET /
app.get("/", (req, res) => {
  // Return a JSON response
  res.json({ message: MESSAGE });
});

// API route used by the frontend to fetch the latest message
app.get("/api/message", (req, res) => {
  res.json({ message: MESSAGE });
});

// Serve static files from the public folder (for example: /index.html)
app.use(express.static(path.join(__dirname, "public")));

// Start the server only when this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    // Log where the server is running
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

// Export app and message so test.js can reuse them
module.exports = { app, MESSAGE };
