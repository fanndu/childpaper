import { useState, useEffect } from 'react';

function ApiKeyConfig({ onApiKeyChange }) {
  const [apiKey, setApiKey] = useState('');
  const [showInput, setShowInput] = useState(false);

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('childpaper_api_key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      if (onApiKeyChange) {
        onApiKeyChange(savedApiKey);
      }
    }
  }, [onApiKeyChange]);

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('childpaper_api_key', apiKey.trim());
      if (onApiKeyChange) {
        onApiKeyChange(apiKey.trim());
      }
      setShowInput(false);
    }
  };

  const handleClear = () => {
    localStorage.removeItem('childpaper_api_key');
    setApiKey('');
    if (onApiKeyChange) {
      onApiKeyChange('');
    }
    setShowInput(false);
  };

  const isConfigured = apiKey.trim().length > 0;

  return (
    <div className="api-key-config">
      {!showInput ? (
        <div className="api-key-status">
          {isConfigured ? (
            <>
              <span className="status-icon">✅</span>
              <span className="status-text">API Key 已配置</span>
              <button
                className="btn btn-small btn-secondary"
                onClick={() => setShowInput(true)}
              >
                修改
              </button>
            </>
          ) : (
            <>
              <span className="status-icon">⚠️</span>
              <span className="status-text">未配置 API Key</span>
              <button
                className="btn btn-small btn-primary"
                onClick={() => setShowInput(true)}
              >
                配置
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="api-key-input-form">
          <div className="form-group">
            <label className="form-label" htmlFor="apiKey">
              Nano Banana Pro API Key *
            </label>
            <input
              id="apiKey"
              type="password"
              className="form-input"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="请输入 API Key"
              maxLength={100}
            />
            <p className="form-hint">
              获取 API Key：{' '}
              <a
                href="https://kie.ai/api-key"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://kie.ai/api-key
              </a>
            </p>
          </div>
          <div className="api-key-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              保存
            </button>
            <button className="btn btn-secondary" onClick={() => setShowInput(false)}>
              取消
            </button>
            {isConfigured && (
              <button className="btn btn-danger" onClick={handleClear}>
                清除
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ApiKeyConfig;
