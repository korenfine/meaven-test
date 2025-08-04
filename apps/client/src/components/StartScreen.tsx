import { useState } from 'react';
import { User } from '../types';
import { ApiService } from '../services/api';

interface StartScreenProps {
  onStartGame: (user: User) => void;
}

export function StartScreen({ onStartGame }: StartScreenProps) {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Try to get existing user first
      let user: User;
      try {
        user = await ApiService.getUserByUsername(username.trim());
      } catch {
        // User doesn't exist, create new one
        user = await ApiService.createUser({ username: username.trim() });
      }

      onStartGame(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start game');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="start-screen">
      <h1>Reaction Time Game</h1>
      <p>Test your reaction time and quick decision making!</p>
      
      <form onSubmit={handleSubmit} className="start-form">
        <div className="form-group">
          <label htmlFor="username">Enter your username:</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Your username"
            disabled={isLoading}
            required
          />
        </div>
        
        {error && <div className="error">{error}</div>}
        
        <button type="submit" disabled={isLoading || !username.trim()}>
          {isLoading ? 'Starting...' : 'START'}
        </button>
      </form>

      <div className="instructions">
        <h3>How to play:</h3>
        <ul>
          <li>Wait for the indicator to appear (2-5 seconds)</li>
          <li>When you see the indicator, quickly press:</li>
          <li><strong>'a'</strong> if it appears on the <strong>left</strong></li>
          <li><strong>'l'</strong> if it appears on the <strong>right</strong></li>
          <li>You have 1 second to react!</li>
        </ul>
      </div>
    </div>
  );
} 