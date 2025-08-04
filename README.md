# Reaction Time Game

A web application that tests and provides feedback on user reaction time and quick decision making.

## Features

- **Reaction Time Testing**: Users must react to visual indicators within 1 second
- **Multiple Game States**: Waiting, showing indicator, and feedback phases
- **User Management**: Create and track users with their successful steps
- **External API Integration**: 
  - Genderize.io for gender detection
  - Random User Generator for mock data enrichment
- **Leaderboard**: Track all users sorted by successful steps
- **Real-time Feedback**: Immediate feedback for correct/incorrect responses

## Game Rules

1. **Start**: Enter username and click START
2. **Waiting Phase**: Wait 2-5 seconds for indicator to appear
3. **Reaction Phase**: When indicator appears, press:
   - `'a'` if indicator is on the **left** side
   - `'l'` if indicator is on the **right** side
4. **Feedback**: You have 1 second to react
5. **Results**:
   - **Success**: Correct key pressed while indicator is visible
   - **Too Soon**: Any key pressed during waiting phase
   - **Wrong Key**: Incorrect key pressed during reaction phase
   - **Too Late**: No key pressed within 1 second

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Monorepo**: Nx workspace
- **Styling**: SCSS
- **APIs**: Genderize.io, Random User Generator

## Project Structure

```
meaven-test/
├── apps/
│   ├── client/          # React frontend
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │  ├── Game
│   │   │   │  ├── StartScreen
│   │   │   ├── interfaces/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   │── main.tsx
│   │   │   └── styles.scss
│   │   └── index.html
│   └── api/                  # Express backend
│       ├── src/
│       │   ├── api/
│       │   ├── apiClient/
│       │   ├── controllers/
│       │   ├── middlewares/
│       │   ├── models/
│       │   ├── routes/
│       │   ├── services/
│       │   ├── storages/
│       │   ├── utils/
│       │   └── validators/
│       └── main.ts
└── package.json
```

## Installation

1. **Clone the repository** (if not already done)
2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

## Running the Application

### Development Mode (Recommended)

Run both frontend and backend simultaneously:
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:4200
- Backend: http://localhost:3001

### Individual Services

**Frontend only:**
```bash
npm run dev:frontend
```

**Backend only:**
```bash
npm run dev:backend
```

### Production Build

```bash
npm run build
```

## API Endpoints

### User Management
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update user's successful steps
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/username/:username` - Get user by username

### Leaderboard
- `GET /api/users/leaderboard/all` - Get all users sorted by successful steps

### Health Check
- `GET /health` - API health status

## Testing

```bash
npm run test
```

## Linting

```bash
npm run lint
```

## How to Play

1. **Start the application** using `npm run dev`
2. **Open your browser** and navigate to http://localhost:4200
3. **Enter your username** and click START
4. **Wait for the indicator** to appear (2-5 seconds)
5. **React quickly** by pressing:
   - `'a'` for left side indicator
   - `'l'` for right side indicator
6. **Watch for feedback** and continue playing
7. **Track your progress** with successful steps counter

## External API Integration

The backend automatically enriches user data with:

1. **Gender Detection** (Genderize.io):
   - Probability > 0.95: Determined gender
   - Probability ≤ 0.95: "undetermined"

2. **Mock Data** (Random User Generator):
   - Based on detected gender
   - Includes name, location, contact info, and profile picture

## Development Notes

- **In-memory Storage**: User data is stored in memory (resets on server restart)
- **CORS Enabled**: Frontend can communicate with backend
- **Error Handling**: Comprehensive error handling for API calls
- **Responsive Design**: Works on desktop and mobile devices
- **TypeScript**: Full type safety for both frontend and backend

## Troubleshooting

1. **Port Conflicts**: Ensure ports 3001 and 4200 are available
2. **API Errors**: Check if external APIs (Genderize.io, Random User Generator) are accessible
3. **Build Issues**: Run `npm install` to ensure all dependencies are installed
4. **Node Version**: Ensure you're using Node.js 18+ (warnings may appear but app should work)

## Future Enhancements

- Persistent database storage
- User authentication
- Advanced statistics and analytics
- Sound effects and animations
- Multiplayer mode
- Custom difficulty levels
