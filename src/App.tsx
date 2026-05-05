/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from '@/src/context/AppContext';
import Shell from '@/src/components/layout/Shell';
import Onboarding from '@/src/pages/onboarding/Onboarding';
import Home from '@/src/pages/Home';
import Practice from '@/src/pages/Practice';
import Rank from '@/src/pages/Rank';

const AppRoutes = () => {
  const { user } = useApp();

  return (
    <Routes>
      {/* Onboarding Flow */}
      <Route path="/onboarding" element={<Onboarding />} />

      {/* Main Pages wrapped in Shell */}
      <Route path="/dashboard" element={<Shell><Home /></Shell>} />
      <Route path="/practice" element={<Shell><Practice /></Shell>} />
      <Route path="/rank" element={<Shell><Rank /></Shell>} />

      {/* Placeholders for missing screens */}
      <Route path="/planner" element={<Shell><div className="p-8 text-center text-on-surface-variant"><h1 className="text-2xl font-bold mb-4">Study Planner</h1><p>Coming soon to your rank-building journey!</p></div></Shell>} />
      <Route path="/profile" element={<Shell><div className="p-8 text-center text-on-surface-variant"><h1 className="text-2xl font-bold mb-4">Your Profile</h1><p>Achievements and settings will appear here.</p></div></Shell>} />

      {/* Default Redirection */}
      <Route 
        path="/" 
        element={user.onboardingComplete ? <Navigate to="/dashboard" /> : <Navigate to="/onboarding" />} 
      />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}
