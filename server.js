const express = require('express');
require('dotenv').config();
const chatHandler = require('./api/chat');
 
const app = express();
const PORT = process.env.PORT || 3000;
 
app.use(express.json());
app.use(express.static(__dirname));
 
// API Endpoint for Chatbot (shared with Vercel serverless handler)
app.all('/api/chat', chatHandler);
 
app.listen(PORT, () => {
  console.log(`🚀 Sparrow Films Server running on http://localhost:${PORT}`);
});
