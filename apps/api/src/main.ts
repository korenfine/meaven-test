import express, { Request, Response } from 'express';
import cors from 'cors';
import { userRoutes } from './routes/user.routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();
const port = process.env['PORT'] || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(errorHandler);

// Routes
app.use('/api/users', userRoutes);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'Reaction Time Game API is running' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 