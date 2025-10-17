import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.jsx';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import Courses from './pages/Courses/Courses.jsx';
import Lessons from './pages/Lessons/Lessons.jsx';
import Classes from './pages/Classes/Classes.jsx';
import Students from './pages/Students/Students.jsx';
import Settings from './pages/Settings/Settings.jsx';

function App(){
  return (
    <Routes>
      <Route element={<AppLayout />}> 
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/students" element={<Students />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
