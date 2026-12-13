import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { MotionProvider } from './lib/motion.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import './styles.css';

// previous: createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
// #new start - motion provider + error boundary wrap the app
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </MotionProvider>
  </React.StrictMode>,
);
// #new end
