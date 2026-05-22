function ErrorDisplay({ error, onRetry, onReset }) {
  return (
    <div className="error">
      <div className="error-title">❌ 生成失败</div>
      <div className="error-message">{error.message || '未知错误'}</div>
      <div className="error-actions">
        <button className="btn btn-primary" onClick={onRetry}>
          重试
        </button>
        <button className="btn btn-secondary" onClick={onReset}>
          返回
        </button>
      </div>
    </div>
  );
}

export default ErrorDisplay;
