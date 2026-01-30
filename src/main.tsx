
import React from 'react';
import ReactDOM from 'react-dom/client';

// 1. PRIMERO: Ionic CSS
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

// 2. DESPUÉS: Tu CSS (para sobrescribir)
import './index.css';

// 3. FINALMENTE: App
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);