import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <img src="/header.jpg" alt="LLM Council" className="home-header-image" />
        
        <div className="home-text">
          <h1 className="home-title">LLM Council</h1>
          
          <p className="home-description">
            The idea behind LLM Council is to leverage multiple Large Language Models 
            working together as a collaborative council. Instead of relying on a single LLM provider, 
            you can group them together to get diverse perspectives and better answers.
          </p>

          <div className="home-process">
            <h2>How It Works</h2>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-title">First Opinions</div>
                <div className="step-desc">Ask your question to all models in the council</div>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-title">Peer Review</div>
                <div className="step-desc">Each model reviews and ranks the other responses</div>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-title">Final Answer</div>
                <div className="step-desc">The chairman synthesizes all inputs into one answer</div>
              </div>
            </div>
          </div>

          <button 
            className="start-chatting-btn"
            onClick={() => navigate('/chat')}
          >
            Start Chatting
          </button>
        </div>
      </div>
    </div>
  );
}
