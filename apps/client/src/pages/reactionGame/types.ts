import { GameFeedbackType, GamePhase, GameSide } from "../../interfaces/game.interface";

export interface User {
  id: string;
  username: string;
  successfulSteps: number;
  gender?: string;
  mockData?: any;
  createdAt: string;
  updatedAt: string;
}

export interface GameState {
  phase: GamePhase;
  side?: GameSide;
  feedback?: {
    type: GameFeedbackType;
    message: string;
  };
}

export interface CreateUserRequest {
  username: string;
}

export interface UpdateUserRequest {
  successfulSteps: number;
} 