function ProgressDisplay({ status = 'waiting' }) {
  const getProgressPercent = () => {
    // Simulate progress based on status
    if (status === 'waiting') {
      return 30;
    }
    return 50;
  };

  const getStatusText = () => {
    if (status === 'waiting') {
      return '正在生成中... 预计需要 60 秒';
    }
    return '正在处理...';
  };

  return (
    <div className="progress">
      <div className="progress-icon">⏳</div>
      <div className="progress-text">{getStatusText()}</div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${getProgressPercent()}%` }}
        />
      </div>
      <div className="progress-status">
        请稍候，我们正在为您生成精美的小报...
      </div>
    </div>
  );
}

export default ProgressDisplay;
