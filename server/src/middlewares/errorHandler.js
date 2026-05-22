/**
 * Global error handler middleware
 */
export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Handle specific error types
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: '输入验证失败',
      details: err.message
    });
  }

  if (err.code === 'ENOENT') {
    return res.status(404).json({
      success: false,
      error: '资源未找到'
    });
  }

  // Handle API errors
  if (err.response?.status === 401) {
    return res.status(500).json({
      success: false,
      error: 'API 认证失败，请检查 API Key'
    });
  }

  if (err.response?.status === 402) {
    return res.status(500).json({
      success: false,
      error: 'API 余额不足'
    });
  }

  if (err.response?.status === 429) {
    return res.status(429).json({
      success: false,
      error: '请求过于频繁，请稍后再试'
    });
  }

  // Default error response
  res.status(500).json({
    success: false,
    error: err.message || '服务器内部错误'
  });
};
