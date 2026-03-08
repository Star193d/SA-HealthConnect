import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Billing from './pages/Billing';
import DHIS2 from './pages/DHIS2';
import HR from './pages/HR';
import Layout from './components/Layout';
import Appointments from './pages/Appointments';
import Inventory from './pages/Inventory';
import Labs from './pages/Labs';
import Settings from './pages/Settings';

// Placeholder pages for incomplete modules
const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-full text-slate-500 animate-fade-in">
    <h2 className="text-2xl font-bold">{title} Module (Coming Soon)</h2>
  </div>
);

export default function App() {
  const [role, setRole] = useState<string>('Administrator');
  const [page, setPage] = useState('dashboard');

  const handleLogout = () => {
    setPage('dashboard');
  };

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard setPage={setPage} />;
      case 'patients': return <Patients />;
      case 'billing': return <Billing />;
      case 'dhis2': return <DHIS2 />;
      case 'hr': return <HR />;
      case 'appointments': return <Appointments />;
      case 'labs': return <Labs />;
      case 'inventory': return <Inventory />;
      case 'settings': return <Settings />;
      default: return <Dashboard setPage={setPage} />;
    }
  };

  return (
    <Layout page={page} setPage={setPage} role={role} onLogout={handleLogout}>
      {renderPage()}
    </Layout>
  );
}
