import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';

import './styles/global.css';
import App from './App';
import PortfolioAtmosphere from './components/layout/PortfolioAtmosphere';
import './styles/light-theme.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
      <PortfolioAtmosphere />
    </MotionConfig>
  </StrictMode>,
);