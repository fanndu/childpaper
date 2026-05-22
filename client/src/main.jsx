import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createGenerationTask, pollTaskStatus } from './services/api';
import InputForm from './components/InputForm';
import ApiKeyConfig from './components/ApiKeyConfig';
import ProgressDisplay from './components/ProgressDisplay';
import ImageResult from './components/ImageResult';
import ErrorDisplay from './components/ErrorDisplay';
import './styles/main.css';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [state, setState] = useState('idle'); // idle, generating, success, error
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [lastInput, setLastInput] = useState(null);

  const handleGenerate = async (params) => {
    // Check if API key is configured
    if (!apiKey) {
      setError(new Error('请先配置 API Key'));
      setState('error');
      return;
    }

    setState('generating');
    setError(null);
    setLastInput({ ...params, apiKey });

    try {
      // Create generation task with API key
      const taskData = await createGenerationTask({
        ...params,
        apiKey
      });
      const { taskId } = taskData;

      // Poll task status
      const finalStatus = await pollTaskStatus(
        taskId,
        (status) => {
          // Progress callback (optional)
          console.log('Task status:', status);
        }
      );

      // Success
      setResult(finalStatus);
      setState('success');
    } catch (err) {
      // Error
      console.error('Generation error:', err);
      setError(err);
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setError(null);
  };

  const handleRetry = () => {
    if (lastInput) {
      handleGenerate(lastInput);
    }
  };

  return (
    <div>
      <header className="header">
        <h1>儿童识字小报生成器</h1>
        <p>基于 AI 的儿童教育内容生成工具</p>
      </header>

      <div className="container">
        {/* API Key Configuration */}
        <ApiKeyConfig onApiKeyChange={setApiKey} />

        {state === 'idle' && (
          <InputForm onSubmit={handleGenerate} disabled={false} />
        )}

        {state === 'generating' && (
          <>
            <InputForm
              onSubmit={handleGenerate}
              disabled={true}
            />
            <ProgressDisplay />
          </>
        )}

        {state === 'success' && result && (
          <>
            <InputForm
              onSubmit={handleGenerate}
              disabled={false}
            />
            <ImageResult
              data={result}
              onReset={handleReset}
            />
          </>
        )}

        {state === 'error' && (
          <>
            <InputForm
              onSubmit={handleGenerate}
              disabled={false}
            />
            <ErrorDisplay
              error={error}
              onRetry={handleRetry}
              onReset={handleReset}
            />
          </>
        )}
      </div>
    </div>
  );
}

// Mount the app
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
