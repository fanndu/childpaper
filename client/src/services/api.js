/**
 * API Client for ChildPaper
 * Handles all API calls to the backend server
 */

const API_BASE_URL = '/api';

/**
 * Get all available themes
 * @returns {Promise<Array>} List of themes
 */
export async function getThemes() {
  const response = await fetch(`${API_BASE_URL}/themes`);
  if (!response.ok) {
    throw new Error('获取主题列表失败');
  }
  const data = await response.json();
  return data.data;
}

/**
 * Get keywords for a specific theme
 * @param {string} themeId - Theme ID
 * @returns {Promise<object>} Vocabulary data
 */
export async function getKeywords(themeId) {
  const response = await fetch(`${API_BASE_URL}/keywords/${themeId}`);
  if (!response.ok) {
    throw new Error('获取词汇表失败');
  }
  const data = await response.json();
  return data.data;
}

/**
 * Create a generation task
 * @param {object} params - Generation parameters
 * @param {string} params.theme - Theme name
 * @param {string} params.title - Poster title
 * @param {string} params.apiKey - API Key for authentication
 * @param {string} params.aspectRatio - Aspect ratio (optional)
 * @param {string} params.resolution - Resolution (optional)
 * @param {string} params.outputFormat - Output format (optional)
 * @returns {Promise<object>} Task data with taskId
 */
export async function createGenerationTask(params) {
  const response = await fetch(`${API_BASE_URL}/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(params)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '创建生成任务失败');
  }

  const data = await response.json();
  return data.data;
}

/**
 * Get task status
 * @param {string} taskId - Task ID
 * @returns {Promise<object>} Task status data
 */
export async function getTaskStatus(taskId) {
  const response = await fetch(`${API_BASE_URL}/status/${taskId}`);
  if (!response.ok) {
    throw new Error('查询任务状态失败');
  }
  const data = await response.json();
  return data.data;
}

/**
 * Poll task status until completion
 * @param {string} taskId - Task ID
 * @param {Function} onProgress - Callback function on each poll
 * @param {number} interval - Polling interval in ms (default: 3000)
 * @returns {Promise<object>} Final task status
 */
export async function pollTaskStatus(taskId, onProgress, interval = 3000) {
  const maxPolls = 40; // Maximum 40 polls (2 minutes)
  let pollCount = 0;

  while (pollCount < maxPolls) {
    const status = await getTaskStatus(taskId);

    // Call progress callback
    if (onProgress) {
      onProgress(status);
    }

    // Check if task is complete
    if (status.status === 'success') {
      return status;
    }

    if (status.status === 'fail') {
      throw new Error(status.error || '任务失败');
    }

    // Wait before next poll
    await new Promise(resolve => setTimeout(resolve, interval));
    pollCount++;
  }

  throw new Error('任务超时');
}
