import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Inbox } from './pages/Inbox';
import { FlowBuilder } from './pages/FlowBuilder';
import { Placeholder } from './pages/Placeholder';
import { IntentStudio } from './pages/IntentStudio';
import { Contacts } from './pages/Contacts';

import { DeliveryDashboard } from './pages/DeliveryDashboard';

import { AppProvider } from './context/AppContext';
import { WhatsAppNumbers } from './pages/WhatsAppNumbersPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="numbers" element={<WhatsAppNumbers />} />
            <Route path="inbox" element={<Inbox />} />
            <Route path="brain" element={<IntentStudio />} />
            <Route path="behavior" element={<FlowBuilder />} />
            <Route path="delivery" element={<DeliveryDashboard />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="settings" element={<Placeholder title="Settings" />} />
            <Route path="*" element={<Placeholder title="Not Found" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
