import { Request, Response } from 'express';
import userService from '../services/user.service';
import { CreateUserRequest, UpdateUserRequest } from '../models/user.interface';
import { AppError } from '../utils/AppError';
import { asyncHandler } from '../middlewares/asyncHandler';
import inMemoryUserStorage from '../storages/inMemoryStorage';

class UserController {
  createUser = asyncHandler(async (req: Request, res: Response) => {
    const { username } = req.body as CreateUserRequest;
    const trimmedUsername = username.trim();

    const existingUser = await userService.getUserByUsername(trimmedUsername);
    if (existingUser) {
      res.json({ existingUser });
      return;
    }

    const user = await userService.createUser({ username: trimmedUsername });
    res.json(user);
  });

  updateUser = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { successfulSteps } = req.body as UpdateUserRequest;

    const user = await userService.updateUser(id, { successfulSteps });
    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.json(user);
  });

  getUser = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await userService.getUser(id);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.json(user);
  });

  getUserByUsername = asyncHandler(async (req: Request, res: Response) => {
    const { username } = req.params;
    const user = await userService.getUserByUsername(username.trim());

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.json(user);
  });

  getLeaderboard = asyncHandler(async (_req: Request, res: Response) => {
    const users = await userService.getAllUsers();
    res.json(users);
  });
}

export default new UserController();
