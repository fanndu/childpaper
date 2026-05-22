import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables FIRST, before importing routes
dotenv.config();

// Debug: Check if environment variables are loaded
console.log('VOCABULARIES_PATH:', process.env.VOCABULARIES_PATH);
console.log('NANO_BANANA_API_KEY:', process.env.NANO_BANANA_API_KEY ? '***loaded***' : 'undefined');

import routes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
