import { useState, useEffect, useCallback, useRef } from 'react';
import { User, GameState } from '../types';
import { ApiService } from '../services/api';
import { GameProps, GamePhase, GameSide, GameFeedbackType } from '../interfaces/game.interface';

const FeedbackMessage = {
  Success: 'Success!',
  Mistake: 'Wrong Key',
  TooLate: 'Too Late',
  TooSoon: 'Too Soon'
}

export function Game({ user, onGameEnd }: GameProps) {
  const [gameState, setGameState] = useState<GameState>({ phase: GamePhase.Waiting });
  const gameStateRef = useRef<GameState>(gameState);
  const [successfulSteps, setSuccessfulSteps] = useState(user.successfulSteps);
  const [currentUser, setCurrentUser] = useState(user);

  const startWaitingPhase = useCallback(() => {
    console.log('startWaitingPhase');
    const waitTime = Math.random() * 3000 + 2000; // 2-5 seconds
    
    setGameState({ phase: GamePhase.Waiting });
    
    setTimeout(() => {
      const side = Math.random() < 0.5 ? GameSide.Left : GameSide.Right;
      setGameState({ phase: GamePhase.Showing, side });
      
      // Show indicator for 1 second
      setTimeout(() => {
        if (gameStateRef.current.phase === GamePhase.Showing) {
          // Too late
          setGameState({
            phase: GamePhase.Feedback,
            feedback: { type: GameFeedbackType.Mistake, message: FeedbackMessage.TooLate }
          });
        }
      }, 1000);
    }, waitTime);
  }, [gameState.phase]);

  const handleKeyPress = useCallback(async (event: KeyboardEvent) => {
    if (gameState.phase === GamePhase.Waiting) {
      // Too soon
      setGameState({
        phase: GamePhase.Feedback,
        feedback: { type: GameFeedbackType.Mistake, message: FeedbackMessage.TooSoon }
      });
      return;
    }

    if (gameState.phase === GamePhase.Showing) {
      const correctKey = gameState.side === GameSide.Left ? 'a' : 'l';
      const pressedKey = event.key.toLowerCase();

      if (pressedKey === correctKey) {
        // Success
        const newSuccessfulSteps = successfulSteps + 1;
        setSuccessfulSteps(newSuccessfulSteps);
        
        try {
          const updatedUser = await ApiService.updateUser(currentUser.id, {
            successfulSteps: newSuccessfulSteps
          });
          setCurrentUser(updatedUser);
        } catch (error) {
          console.error('Failed to update user:', error);
        }

        setGameState({
          phase: GamePhase.Feedback,
          feedback: { type: GameFeedbackType.Success, message: FeedbackMessage.Success }
        });
      } else {
        // Wrong key
        setGameState({
          phase: GamePhase.Feedback,
          feedback: { type: GameFeedbackType.Mistake, message: FeedbackMessage.Mistake }
        });
      }
    }
  }, [gameState.phase, gameState.side, successfulSteps, currentUser.id]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  useEffect(() => {
    if (gameState.phase === GamePhase.Feedback) {
      // Show feedback for 2 seconds, then restart
      const timer = setTimeout(() => {
        startWaitingPhase();
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [gameState.phase, startWaitingPhase]);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    startWaitingPhase();
  }, []);

  const renderIndicator = () => {
    if (gameState.phase === GamePhase.Showing && gameState.side) {
      return (
        <div className={`indicator ${gameState.side}`}>
          <div className="circle"></div>
        </div>
      );
    }
    return null;
  };

  const renderFeedback = () => {
    if (gameState.phase === GamePhase.Feedback && gameState.feedback) {
      return (
        <div className={`feedback ${gameState.feedback.type}`}>
          {gameState.feedback.message}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="game">
      <div className="game-header">
        <h2>Player: {currentUser.username}</h2>
        <p>Successful Steps: {successfulSteps}</p>
        <button onClick={onGameEnd} className="exit-button">
          Exit Game
        </button>
      </div>

      <div className="game-area">
        {gameState.phase === GamePhase.Waiting && (
          <div className="waiting-message">
            <p>Get ready...</p>
            <p>Wait for the indicator to appear</p>
          </div>
        )}

        {renderIndicator()}
        {renderFeedback()}
      </div>

      <div className="game-instructions">
        <p>Press <strong>'a'</strong> for left, <strong>'l'</strong> for right</p>
      </div>
    </div>
  );
} 