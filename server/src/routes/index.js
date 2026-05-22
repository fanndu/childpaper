import express from 'express';
import GenerateController from '../controllers/generate.controller.js';
import { asyncWrapper } from '../utils/asyncWrapper.js';

const router = express.Router();

// Lazy initialization of controller
let controller = null;

const getController = () => {
  if (!controller) {
    controller = new GenerateController();
  }
  return controller;
};

// GET /api/themes - Get all available themes
router.get('/themes', asyncWrapper((req, res, next) => getController().getThemes(req, res, next)));

// GET /api/keywords/:theme - Get keywords for a specific theme
router.get('/keywords/:theme', asyncWrapper((req, res, next) => getController().getKeywords(req, res, next)));

// POST /api/generate - Create a generation task
router.post('/generate', asyncWrapper((req, res, next) => getController().generate(req, res, next)));

// GET /api/status/:taskId - Get task status
router.get('/status/:taskId', asyncWrapper((req, res, next) => getController().getStatus(req, res, next)));

export default router;
