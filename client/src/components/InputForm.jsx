import { useState, useEffect } from 'react';
import { getThemes, getKeywords } from '../services/api';

function InputForm({ onSubmit, disabled }) {
  const [themes, setThemes] = useState([]);
  const [selectedTheme, setSelectedTheme] = useState('');
  const [title, setTitle] = useState('');
  const [keywords, setKeywords] = useState(null);
  const [showKeywords, setShowKeywords] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load themes on mount
  useEffect(() => {
    async function loadThemes() {
      try {
        const data = await getThemes();
        setThemes(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load themes:', error);
        setLoading(false);
      }
    }
    loadThemes();
  }, []);

  // Load keywords when theme changes
  useEffect(() => {
    async function loadKeywords() {
      if (selectedTheme) {
        try {
          const data = await getKeywords(selectedTheme);
          setKeywords(data);
        } catch (error) {
          console.error('Failed to load keywords:', error);
          setKeywords(null);
        }
      }
    }
    loadKeywords();
  }, [selectedTheme]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedTheme && title.trim()) {
      onSubmit({
        theme: selectedTheme,
        title: title.trim()
      });
    }
  };

  const isFormValid = selectedTheme && title.trim();

  if (loading) {
    return <div className="form">加载中...</div>;
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="theme">
          选择主题 *
        </label>
        <select
          id="theme"
          className="form-select"
          value={selectedTheme}
          onChange={(e) => {
            setSelectedTheme(e.target.value);
            setShowKeywords(true);
          }}
          disabled={disabled}
        >
          <option value="">请选择一个主题</option>
          {themes.map((theme) => (
            <option key={theme.id} value={theme.id}>
              {theme.icon} {theme.name}
            </option>
          ))}
        </select>
        <p className="form-hint">选择小报的主题场景</p>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="title">
          小报标题 *
        </label>
        <input
          id="title"
          type="text"
          className="form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="例如：走进超市"
          disabled={disabled}
          maxLength={30}
        />
        <p className="form-hint">
          {title.length}/30 字符
        </p>
      </div>

      {showKeywords && keywords && (
        <div className="keywords">
          <div className="keywords-title">词汇预览</div>
          {Object.entries(keywords.categories).map(([category, items]) => (
            <div key={category} className="keywords-category">
              <div className="keywords-category-title">{category}</div>
              <div className="keywords-list">
                {items.map((item, index) => (
                  <span key={index} className="keyword-item">
                    <span className="keyword-pinyin">{item.pinyin}</span>
                    <span className="keyword-hanzi">{item.hanzi}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary"
        disabled={disabled || !isFormValid}
      >
        {disabled ? '生成中...' : '生成小报'}
      </button>
    </form>
  );
}

export default InputForm;
