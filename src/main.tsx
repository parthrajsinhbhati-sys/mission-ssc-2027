import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register PWA service worker for offline caching
try {
  registerSW({ immediate: true });
} catch {
  // Ignore SW registration error in restricted preview frames
}

createRoot(document.getElementById('root')!).render(<App />);
