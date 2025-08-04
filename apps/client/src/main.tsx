import React from 'react';
import { createRoot } from 'react-dom/client';
import { ReactionGame } from './pages/reactionGame/ReactionGame';
import './styles.scss';

const root = createRoot(document.getElementById('root')!);
root.render(
  <ReactionGame />
); 