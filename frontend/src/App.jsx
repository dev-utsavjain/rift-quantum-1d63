import React from 'react';
import { Routes, Route } from 'react-router-dom';
import About from '@pages/About';
import TodoDashboard from '@pages/TodoDashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/tododashboard" element={<TodoDashboard />} />
      </Routes>
    </div>
  );
}