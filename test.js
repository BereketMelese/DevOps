// Import the message from server.js so the test matches the app output
const { MESSAGE } = require("./server");

// Check whether the message contains the word "DevOps"
const hasDevOps = MESSAGE.includes("DevOps");

if (hasDevOps) {
  // Exit with success for CI/CD pipeline
  console.log('Test passed: message includes "DevOps".');
  process.exit(0);
} else {
  // Exit with error so pipeline fails when condition is not met
  console.error('Test failed: message does not include "DevOps".');
  process.exit(1);
}
