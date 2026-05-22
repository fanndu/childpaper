/**
 * Task Polling Service
 * Manages polling for task status
 */
class TaskPollingService {
  /**
   * Poll task status until completion
   * @param {string} taskId - The task ID to poll
   * @param {Function} queryFn - Function to query task status
   * @param {object} options - Polling options
   * @param {number} options.interval - Polling interval in ms (default: 3000)
   * @param {number} options.maxPolls - Maximum number of polls (default: 40)
   * @param {Function} onProgress - Callback function on each poll
   * @returns {Promise<object>} Final task status
   */
  async pollTask(taskId, queryFn, options = {}) {
    const {
      interval = 3000,
      maxPolls = 40,
      onProgress = null
    } = options;

    let pollCount = 0;

    while (pollCount < maxPolls) {
      try {
        // Query task status
        const result = await queryFn(taskId);

        // Call progress callback if provided
        if (onProgress) {
          onProgress(result);
        }

        // Check if task is complete
        if (result.status === 'success') {
          return result;
        }

        if (result.status === 'fail') {
          throw new Error(result.failMsg || '任务失败');
        }

        // Wait before next poll
        await this.sleep(interval);
        pollCount++;

      } catch (error) {
        // If it's not a task failure error, throw it
        if (error.message && !error.message.includes('任务失败')) {
          throw error;
        }
        throw error;
      }
    }

    throw new Error('任务超时');
  }

  /**
   * Sleep for a specified duration
   * @param {number} ms - Duration in milliseconds
   * @returns {Promise<void>}
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default TaskPollingService;
