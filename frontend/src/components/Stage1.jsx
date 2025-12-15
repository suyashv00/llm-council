import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { getModelInfo } from '../utils/modelLogos';
import './Stage1.css';

export default function Stage1({ responses }) {
  const [activeTab, setActiveTab] = useState(0);

  if (!responses || responses.length === 0) {
    return null;
  }

  return (
    <div className="stage stage1">
      <h3 className="stage-title">Stage 1: Individual Responses</h3>

      <div className="tabs">
        {responses.map((resp, index) => {
          const modelInfo = getModelInfo(resp.model);
          return (
            <button
              key={index}
              className={`tab ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
              title={modelInfo.provider}
            >
              <img src={modelInfo.logo} alt={modelInfo.displayName} className="model-logo" />
              <span className="model-name-text">{modelInfo.displayName}</span>
            </button>
          );
        })}
      </div>

      <div className="tab-content">
        <div className="model-header">
          {(() => {
            const modelInfo = getModelInfo(responses[activeTab].model);
            return (
              <>
                <img src={modelInfo.logo} alt={modelInfo.displayName} className="model-logo-large" />
                <div className="model-info">
                  <h4>{modelInfo.displayName}</h4>
                  <p className="provider">{modelInfo.provider}</p>
                </div>
              </>
            );
          })()}
        </div>
        <div className="response-text markdown-content">
          <ReactMarkdown>{responses[activeTab].response}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
