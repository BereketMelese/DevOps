// Import the Express framework
const express = require("express");

// Create an Express application instance
const app = express();

// Set the port for the server
const PORT = 3000;

// Define the message used by the API response
const MESSAGE = "Hello DevOps v1";

// Define one route: GET /
app.get("/", (req, res) => {
  // Return a JSON response
  res.json({ message: MESSAGE });
});

// Start the server only when this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    // Log where the server is running
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

// Export app and message so test.js can reuse them
module.exports = { app, MESSAGE };
