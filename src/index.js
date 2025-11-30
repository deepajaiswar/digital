import React from 'react';
import { createRoot } from 'react-dom/client'; // Use createRoot from react-dom/client
import './global.css'; // Import global styles
import App from './App';

const container = document.getElementById('root'); // Get the root element
const root = createRoot(container); // Create a root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);