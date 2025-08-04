import { NextFunction, Request, Response } from "express";
import { CreateUserRequest, UpdateUserRequest } from "../models/user.interface";

class UserValidator {
    validUsername(req: Request, res: Response, next: NextFunction) {
        const { username } = req.body as CreateUserRequest;
        
        if (!username || typeof username !== 'string' || username.trim().length === 0) {
            res.status(400).json({ error: 'Username is required' });
            return;
          }

          next();
    }

    validSuccessfulSteps(req: Request, res: Response, next: NextFunction) {
        const { successfulSteps } = req.body as UpdateUserRequest; 
        
        if (typeof successfulSteps !== 'number' || successfulSteps < 0) {
            res.status(400).json({ error: 'Successful steps must be a non-negative number' });
            return;
        }

          next()
    }
}

export default new UserValidator;