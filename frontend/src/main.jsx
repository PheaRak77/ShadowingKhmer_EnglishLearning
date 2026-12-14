import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AppProvider } from './reducer/appReducer.js';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './index.css';

if (typeof window !== 'undefined') {
  window.__skBootStage = 'main-loaded';
}

const rootEl = document.getElementById('root');

try {
  if (typeof window !== 'undefined') {
    window.__skBootStage = 'react-render';
  }
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <ErrorBoundary>
        <AppProvider>
          <App />
        </AppProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );
} catch (err) {
  console.error('ShadowingKhmer failed to mount:', err);
  if (rootEl) {
    const safeMsg = String(err?.message || err || 'Unknown startup error').replace(/[<>&]/g, '');
    rootEl.innerHTML =
      '<div class="sk-boot-wrap"><div style="max-width:340px;text-align:center;font-size:13px;line-height:1.5;">' +
      '<p style="font-weight:700;margin-bottom:6px;">ShadowingKhmer failed to start</p>' +
      '<p style="opacity:0.75;font-size:12px;margin-bottom:12px;">' + safeMsg + '</p>' +
      '<button type="button" onclick="window.location.reload()" class="sk-boot-btn">Reload Page</button>' +
      '</div></div>';
  }
}

