const express = require('express');
const app = express();
const PORT = 8080;
const HOST = '127.0.0.1';

// Middleware for JSON body parsing
app.use(express.json());

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Planogram Compliance Mock Server is running',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Mock server running at http://${HOST}:${PORT}`);
});
