import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app/App';
import { StoreProvider } from './app/providers/StoreProvider';
import './styles.css';

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StoreProvider>
      <BrowserRouter basename={routerBasename}>
        <App />
      </BrowserRouter>
    </StoreProvider>
  </React.StrictMode>,
);

registerSW({ immediate: true });
