import { useState, useEffect } from 'react';
import { TEMP_DATASET, getRandomExample } from './data/dataset';
import './App.css';

function App() {
  const [currentExample, setCurrentExample] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [resultMessage, setResultMessage] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [usedIndices, setUsedIndices] = useState(new Set());

  // Initialize with first example
  useEffect(() => {
    loadNewExample();
  }, []);

  const loadNewExample = () => {
    // Get a random example that hasn't been used yet
    let availableExamples = TEMP_DATASET.filter((_, index) => !usedIndices.has(index));
    
    // If all examples have been used, reset the used indices
    if (availableExamples.length === 0) {
      setUsedIndices(new Set());
      availableExamples = TEMP_DATASET;
    }

    const randomExample = getRandomExample(availableExamples);
    const exampleIndex = TEMP_DATASET.findIndex(
      ex => ex.post === randomExample.post && ex.reply === randomExample.reply
    );
    
    setCurrentExample(randomExample);
    setUsedIndices(prev => new Set([...prev, exampleIndex]));
    setResultMessage(null);
  };

  const handleGuess = (userGuess) => {
    if (isDisabled || attempts >= 10) {
      return;
    }

    const isCorrect = (userGuess === 'AI' && currentExample.isAI === 1) ||
                     (userGuess === 'Human' && currentExample.isAI === 0);

    setAttempts(prev => prev + 1);
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
      setResultMessage({ type: 'correct', text: 'Correct! Well done!' });
    } else {
      const actualAuthor = currentExample.isAI === 1 ? 'AI' : 'Human';
      setResultMessage({ 
        type: 'incorrect', 
        text: `Incorrect. The reply was written by ${actualAuthor}.` 
      });
    }

    // Disable buttons if we've reached 10 attempts
    if (attempts + 1 >= 10) {
      setIsDisabled(true);
    }
  };

  const handleNext = () => {
    if (attempts < 10) {
      loadNewExample();
    }
  };

  const accuracy = attempts > 0 ? Math.round((correctAnswers / attempts) * 100) : 0;

  return (
    <div className="app">
      <div className="header">
        <h1>AI or Human Guesser</h1>
        <p>Guess whether the reply was written by AI or a Human</p>
      </div>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-label">Attempts</div>
          <div className="stat-value">{attempts}/10</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Correct</div>
          <div className="stat-value">{correctAnswers}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Accuracy</div>
          <div className="stat-value">{accuracy}%</div>
        </div>
      </div>

      {isDisabled && (
        <div className="no-attempts">
          No attempts left
        </div>
      )}

      {currentExample && (
        <>
          <div className="content">
            <div className="post-section">
              <div className="section-label">Original Post</div>
              <div className="text-box">{currentExample.post}</div>
            </div>

            <div className="reply-section">
              <div className="section-label">Reply</div>
              <div className="text-box">{currentExample.reply}</div>
            </div>
          </div>

          <div className="buttons">
            <button
              className="button button-ai"
              onClick={() => handleGuess('AI')}
              disabled={isDisabled || resultMessage !== null}
            >
              AI wrote this reply
            </button>
            <button
              className="button button-human"
              onClick={() => handleGuess('Human')}
              disabled={isDisabled || resultMessage !== null}
            >
              Human wrote this reply
            </button>
          </div>

          {resultMessage && (
            <div className={`result-message result-${resultMessage.type}`}>
              {resultMessage.text}
            </div>
          )}

          <button
            className="button button-next"
            onClick={handleNext}
            disabled={resultMessage === null || attempts >= 10}
          >
            Next example
          </button>
        </>
      )}
    </div>
  );
}

export default App;
