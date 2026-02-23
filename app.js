const express = require('express');

const app = express();
const PORT = 3000;

// Home Route
app.get('/', (req, res) => {
  res.send('App Version 1');
});

// Health Check Route
app.get('/health', (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});