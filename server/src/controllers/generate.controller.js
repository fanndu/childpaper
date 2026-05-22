import VocabularyService from '../services/vocabulary.service.js';
import PromptGeneratorService from '../services/prompt.service.js';
import ImageGenerationService from '../services/imageGeneration.service.js';
import TaskPollingService from '../services/taskPolling.service.js';

/**
 * Generate Controller
 * Handles all generation-related API endpoints
 */
class GenerateController {
  constructor() {
    this.vocabularyService = new VocabularyService(process.env.VOCABULARIES_PATH);
    this.promptService = new PromptGeneratorService();
    this.imageService = new ImageGenerationService(
      process.env.NANO_BANANA_API_KEY,
      process.env.NANO_BANANA_API_URL
    );
    this.pollingService = new TaskPollingService();
  }

  /**
   * Get all available themes
   */
  async getThemes(req, res, next) {
    try {
      const themes = await this.vocabularyService.getAllThemes();
      res.json({
        success: true,
        data: themes
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get keywords/vocabulary for a specific theme
   */
  async getKeywords(req, res, next) {
    try {
      const { theme } = req.params;
      const vocabulary = await this.vocabularyService.getVocabulary(theme);
      res.json({
        success: true,
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create a generation task
   */
  async generate(req, res, next) {
    try {
      const { theme, title, aspectRatio, resolution, outputFormat, apiKey } = req.body;

      // Validate input
      if (!theme || !title) {
        return res.status(400).json({
          success: false,
          error: '缺少必要参数：theme 和 title'
        });
      }

      // Validate API Key
      if (!apiKey) {
        return res.status(400).json({
          success: false,
          error: '缺少 API Key，请在页面配置'
        });
      }

      // Load vocabulary
      const vocabulary = await this.vocabularyService.getVocabulary(theme);

      // Generate prompt
      const prompt = this.promptService.generatePrompt(
        vocabulary.themeName,
        title,
        vocabulary
      );

      // Create image generation service with user-provided API key
      const imageService = new ImageGenerationService(
        apiKey,
        process.env.NANO_BANANA_API_URL
      );

      // Create image generation task
      const taskId = await imageService.createTask(prompt, {
        aspectRatio,
        resolution,
        outputFormat
      });

      // Return task ID immediately (don't wait for completion)
      res.status(202).json({
        success: true,
        data: {
          taskId,
          status: 'waiting',
          estimatedTime: 60
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get task status
   */
  async getStatus(req, res, next) {
    try {
      const { taskId } = req.params;

      if (!taskId) {
        return res.status(400).json({
          success: false,
          error: '缺少 taskId 参数'
        });
      }

      // Query task status from API
      const result = await this.imageService.queryTask(taskId);

      res.json({
        success: true,
        data: {
          taskId: result.taskId,
          status: result.status,
          imageUrl: result.imageUrl,
          completedAt: result.completedAt,
          error: result.failMsg
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

export default GenerateController;
