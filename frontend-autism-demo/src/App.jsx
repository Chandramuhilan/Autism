import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Screening from './pages/Screening';
import RiskReport from './pages/RiskReport';
import Interaction from './pages/Interaction';
import Therapy from './pages/Therapy';
import Progress from './pages/Progress';
import Layout from './components/Layout';

export default function App() {
  const [role, setRole] = useState(null);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleLogout = () => {
    setRole(null);
  };

  if (!role) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Routes>
      <Route element={<Layout role={role} onLogout={handleLogout} />}>
        <Route path="/dashboard" element={<Dashboard role={role} />} />
        <Route path="/screening" element={<Screening />} />
        <Route path="/risk-report" element={<RiskReport />} />
        <Route path="/interaction" element={<Interaction role={role} />} />
        <Route path="/therapy" element={<Therapy />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
