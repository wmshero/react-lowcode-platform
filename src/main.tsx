import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from './lowcode/app/AppProvider';
import AppCanvas from './lowcode/AppCanvas';
import PropertyPanel from './lowcode/panels/PropertyPanel/PropertyPanel';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: 1, border: '1px solid #eee' }}>
          <AppCanvas />
        </div>
        <aside style={{ width: 300, border: '1px solid #eee' }}>
          <PropertyPanel />
        </aside>
      </div>
    </AppProvider>
  </React.StrictMode>
);
