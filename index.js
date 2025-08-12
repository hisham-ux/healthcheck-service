const express = require('express');
const app = express();
const port = 3000;

// Root route - friendly message
app.get('/', (req, res) => {
  res.send('Healthcheck Service is running. Use /health endpoint.');
});

// /health route - returns JSON status
app.get('/health', (req, res) => {
  res.json({ status: "Fine" });
});

app.listen(port, () => {
  console.log(`Healthcheck service running at http://localhost:${port}`);
});
