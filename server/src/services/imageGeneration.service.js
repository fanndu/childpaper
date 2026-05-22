import axios from 'axios';

/**
 * Image Generation Service
 * Wraps the Nano Banana Pro API for image generation
 */
class ImageGenerationService {
  constructor(apiKey, apiUrl) {
    this.apiKey = apiKey;
    this.apiUrl = apiUrl;
  }

  /**
   * Create an image generation task
   * @param {string} prompt - The complete prompt for image generation
   * @param {object} options - Image generation options
   * @param {string} options.aspectRatio - Aspect ratio (default: "3:4")
   * @param {string} options.resolution - Resolution (default: "2K")
   * @param {string} options.outputFormat - Output format (default: "png")
   * @returns {Promise<string>} Task ID
   */
  async createTask(prompt, options = {}) {
    try {
      const {
        aspectRatio = '3:4',
        resolution = '2K',
        outputFormat = 'png'
      } = options;

      // Debug logging
      console.log('API Key length:', this.apiKey?.length);
      console.log('API Key (first 8 chars):', this.apiKey?.substring(0, 8));
      console.log('API URL:', this.apiUrl);

      const requestData = {
        model: 'nano-banana-pro',
        input: {
          prompt,
          image_input: [],
          aspect_ratio: aspectRatio,
          resolution,
          output_format: outputFormat
        }
      };

      const requestConfig = {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      };

      console.log('Request config:', {
        url: `${this.apiUrl}/createTask`,
        headers: requestConfig.headers
      });

      const response = await axios.post(
        `${this.apiUrl}/createTask`,
        requestData,
        requestConfig
      );

      if (response.data.code === 200) {
        return response.data.data.taskId;
      } else {
        throw new Error(response.data.msg || '创建任务失败');
      }
    } catch (error) {
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const errorData = error.response.data;
        throw new Error(errorData.msg || errorData.message || '创建任务失败');
      } else if (error.request) {
        // The request was made but no response was received
        throw new Error('网络错误，无法连接到 API 服务器');
      } else {
        // Something happened in setting up the request that triggered an Error
        throw new Error(error.message || '创建任务失败');
      }
    }
  }

  /**
   * Query task status
   * @param {string} taskId - The task ID
   * @returns {Promise<object>} Task status object
   */
  async queryTask(taskId) {
    try {
      const response = await axios.get(
        `${this.apiUrl}/recordInfo`,
        {
          params: { taskId },
          headers: {
            'Authorization': `Bearer ${this.apiKey}`
          }
        }
      );

      if (response.data.code === 200) {
        const data = response.data.data;

        // Parse resultJson if available
        let imageUrl = null;
        if (data.resultJson) {
          try {
            const resultData = JSON.parse(data.resultJson);
            imageUrl = resultData.resultUrls && resultData.resultUrls[0] ? resultData.resultUrls[0] : null;
          } catch (parseError) {
            console.error('Error parsing resultJson:', parseError);
          }
        }

        return {
          taskId: data.taskId,
          status: data.state, // 'waiting', 'success', 'fail'
          imageUrl,
          failCode: data.failCode,
          failMsg: data.failMsg,
          completedAt: data.completeTime ? new Date(data.completeTime) : null
        };
      } else {
        throw new Error(response.data.msg || '查询任务状态失败');
      }
    } catch (error) {
      if (error.response) {
        const errorData = error.response.data;
        throw new Error(errorData.msg || errorData.message || '查询任务状态失败');
      } else if (error.request) {
        throw new Error('网络错误，无法连接到 API 服务器');
      } else {
        throw new Error(error.message || '查询任务状态失败');
      }
    }
  }
}

export default ImageGenerationService;
