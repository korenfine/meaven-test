import { Router } from 'express';
import UserController from '../controllers/user.controller';
import userValidator from '../validators/user.validator';

const router = Router();

// Create a new user
router.post('/', userValidator.validUsername, UserController.createUser);

// Update user's successful steps
router.put('/:id', UserController.updateUser);

// Get user by ID
router.get('/:id', UserController.getUser);

// Get user by username
router.get('/username/:username', UserController.getUserByUsername);

// Get leaderboard (all users sorted by successful steps)
router.get('/leaderboard/all', UserController.getLeaderboard);

export { router as userRoutes }; 