import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { FinanceProvider } from './context/FinanceContext.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FinanceProvider>
      <App />
      <ToastContainer
        position="bottom-right"
        theme="dark"
        autoClose={3000}
        toastStyle={{ background: '#1a2235', border: '1px solid rgba(255,255,255,0.08)', color: '#f1f5f9' }}
      />
    </FinanceProvider>
  </React.StrictMode>
);
