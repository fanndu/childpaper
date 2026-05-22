import fs from 'fs/promises';
import path from 'path';

/**
 * Vocabulary Service
 * Manages loading and querying vocabulary data from JSON files
 */
class VocabularyService {
  constructor(vocabulariesPath) {
    // Convert to absolute path
    this.vocabulariesPath = path.resolve(vocabulariesPath);
    this.cache = new Map();
    console.log('VocabularyService initialized with path:', this.vocabulariesPath);
  }

  /**
   * Get vocabulary by theme ID
   * @param {string} themeId - The theme ID (e.g., 'supermarket')
   * @returns {Promise<object>} Vocabulary data
   */
  async getVocabulary(themeId) {
    // Check cache first
    if (this.cache.has(themeId)) {
      return this.cache.get(themeId);
    }

    // Load from file system
    try {
      const filePath = path.join(this.vocabulariesPath, `${themeId}.json`);
      const content = await fs.readFile(filePath, 'utf-8');
      const vocabulary = JSON.parse(content);

      // Cache it
      this.cache.set(themeId, vocabulary);

      return vocabulary;
    } catch (error) {
      throw new Error(`词库 "${themeId}" 未找到`);
    }
  }

  /**
   * Get all available themes
   * @returns {Promise<Array>} Array of theme objects with id, name, and icon
   */
  async getAllThemes() {
    try {
      const files = await fs.readdir(this.vocabulariesPath);
      const jsonFiles = files.filter(file => file.endsWith('.json'));

      const themes = [];

      for (const file of jsonFiles) {
        try {
          const vocabulary = await this.getVocabulary(path.parse(file).name);
          themes.push({
            id: vocabulary.themeId,
            name: vocabulary.themeName,
            icon: vocabulary.icon || ''
          });
        } catch (error) {
          console.error(`Error loading vocabulary from ${file}:`, error.message);
        }
      }

      return themes;
    } catch (error) {
      throw new Error('无法读取词库目录');
    }
  }

  /**
   * Clear the vocabulary cache
   */
  clearCache() {
    this.cache.clear();
  }
}

export default VocabularyService;
