import React from 'react';
import { routeUserDomain } from './mobile/devicePolicy';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MobileApp from './mobile/MobileApp';
import KioskEntry from './kiosk/KioskEntry';
import AdminApp from './admin/AdminApp';
import './web-fonts.css';
import './styles.css';
import './refined-eco.css';
import './kiosk/viewport.css';

async function mount() {
  if (await routeUserDomain()) return;
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/mobile/*" element={<MobileApp />} />
          <Route path="/kiosk/*" element={<KioskEntry />} />
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<Navigate to="/mobile" replace />} />
        </Routes>
      </BrowserRouter>
    </React.StrictMode>,
  );
}
void mount();
