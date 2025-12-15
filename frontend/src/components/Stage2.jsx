import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { getModelInfo } from '../utils/modelLogos';
import './Stage2.css';

function deAnonymizeText(text, labelToModel) {
  if (!labelToModel) return text;

  let result = text;
  // Replace each "Response X" with the actual model name
  Object.entries(labelToModel).forEach(([label, model]) => {
    const modelInfo = getModelInfo(model);
    result = result.replace(new RegExp(label, 'g'), `**${modelInfo.displayName}**`);
  });
  return result;
}

export default function Stage2({ rankings, labelToModel, aggregateRankings }) {
  const [activeTab, setActiveTab] = useState(0);

  if (!rankings || rankings.length === 0) {
    return null;
  }

  return (
    <div className="stage stage2">
      <h3 className="stage-title">Stage 2: Peer Rankings</h3>

      <h4>Raw Evaluations</h4>
      <p className="stage-description">
        Each model evaluated all responses (anonymized as Response A, B, C, etc.) and provided rankings.
        Below, model names are shown in <strong>bold</strong> for readability, but the original evaluation used anonymous labels.
      </p>

      <div className="tabs">
        {rankings.map((rank, index) => {
          const modelInfo = getModelInfo(rank.model);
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
            const modelInfo = getModelInfo(rankings[activeTab].model);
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
        <div className="ranking-content markdown-content">
          <ReactMarkdown>
            {deAnonymizeText(rankings[activeTab].ranking, labelToModel)}
          </ReactMarkdown>
        </div>

        {rankings[activeTab].parsed_ranking &&
         rankings[activeTab].parsed_ranking.length > 0 && (
          <div className="parsed-ranking">
            <strong>Extracted Ranking:</strong>
            <ol>
              {rankings[activeTab].parsed_ranking.map((label, i) => {
                const modelInfo = getModelInfo(labelToModel && labelToModel[label]);
                return (
                  <li key={i}>
                    <img src={modelInfo.logo} alt={modelInfo.displayName} className="mini-logo" />
                    {modelInfo.displayName}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>

      {aggregateRankings && aggregateRankings.length > 0 && (
        <div className="aggregate-rankings">
          <h4>Aggregate Rankings (Street Cred)</h4>
          <p className="stage-description">
            Combined results across all peer evaluations (lower score is better):
          </p>
          <div className="aggregate-list">
            {aggregateRankings.map((agg, index) => {
              const modelInfo = getModelInfo(agg.model);
              return (
                <div key={index} className="aggregate-item">
                  <span className="rank-position">#{index + 1}</span>
                  <img src={modelInfo.logo} alt={modelInfo.displayName} className="mini-logo" />
                  <span className="rank-model">{modelInfo.displayName}</span>
                  <span className="rank-score">Avg: {agg.average_rank.toFixed(2)}</span>
                  <span className="rank-count">({agg.rankings_count} votes)</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
