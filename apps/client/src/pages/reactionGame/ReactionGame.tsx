import { useState } from 'react';
import { Game } from '../../components/Game';
import { StartScreen } from '../../components/StartScreen';
import { User } from './types';

export function ReactionGame() {
  const [user, setUser] = useState<User | null>(null);
  const [isGameStarted, setIsGameStarted] = useState(false);

  const handleStartGame = (userData: User) => {
    setUser(userData);
    setIsGameStarted(true);
  };

  const handleGameEnd = () => {
    setIsGameStarted(false);
  };

  return (
    <div className="app">
      {!isGameStarted ? (
        <StartScreen onStartGame={handleStartGame} />
      ) : (
        <Game user={user!} onGameEnd={handleGameEnd} />
      )}
    </div>
  );
} 