import dotenv from 'dotenv';

// Load environment variables FIRST, before importing anything else
dotenv.config();

import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                              ║
║        儿童识字小报生成系统 - Backend Server                  ║
║                                                              ║
║        Server running on: http://localhost:${PORT}             ║
║        Health check: http://localhost:${PORT}/health            ║
║                                                              ║
║        Press Ctrl+C to stop                                  ║
║                                                              ║
╚════════════════════════════════════════════════════════════╝
  `);
});
