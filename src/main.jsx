import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Error boundary for the entire app
const Root = () => (
  <StrictMode>
    <App />
  </StrictMode>
);

// Add error handling for root rendering
try {
  const container = document.getElementById('root');
  if (!container) {
    throw new Error('Root element not found');
  }
  
  const root = createRoot(container);
  root.render(<Root />);
} catch (error) {
  console.error('Failed to render the application:', error);
  // Fallback UI
  document.body.innerHTML = `
    <div style="padding: 2rem; text-align: center; font-family: Arial, sans-serif;">
      <h1>Newton Institute of Technology</h1>
      <p>We're experiencing technical difficulties. Please try again later.</p>
      <p>Contact us for assistance.</p>
    </div>
  `;
}