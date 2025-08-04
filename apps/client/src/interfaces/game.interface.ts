import { User } from '../types';

export interface GameProps {
  user: User;
  onGameEnd: () => void;
}

export enum GamePhase {
  Waiting = 'waiting',
  Showing = 'showing',
  Feedback = 'feedback'
}

export enum GameSide {
  Left = 'left',
  Right = 'right'
}

export enum GameFeedbackType {
  Success = 'success',
  Mistake = 'mistake'
}