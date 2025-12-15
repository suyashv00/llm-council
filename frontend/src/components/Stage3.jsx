import ReactMarkdown from 'react-markdown';
import { getModelInfo } from '../utils/modelLogos';
import './Stage3.css';

export default function Stage3({ finalResponse }) {
  if (!finalResponse) {
    return null;
  }

  const modelInfo = getModelInfo(finalResponse.model);

  return (
    <div className="stage stage3">
      <h3 className="stage-title">Stage 3: Final Council Answer</h3>
      <div className="final-response">
        <div className="chairman-header">
          <img src={modelInfo.logo} alt={modelInfo.displayName} className="model-logo-large" />
          <div className="chairman-info">
            <span className="chairman-label">Chairman: {modelInfo.displayName}</span>
            <p className="provider">{modelInfo.provider}</p>
          </div>
        </div>
        <div className="final-text markdown-content">
          <ReactMarkdown>{finalResponse.response}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
