import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StudentLogin from './pages/StudentLogin';
import StudentDashboard from './pages/StudentDashboard';
import FacultyLogin from './pages/FacultyLogin';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AlumniLoginPage from './pages/AlumniLoginPage';
import AlumniRegisterPage from './pages/AlumniRegisterPage';
import AlumniDashboard from './pages/AlumniDashboard';
import AdmissionsPage from './pages/AdmissionsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/alumni-login" element={<AlumniLoginPage />} />
        <Route path="/alumni-register" element={<AlumniRegisterPage />} />
        <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
        <Route path="admissions" element={<AdmissionsPage/>}/>
      </Routes>
    </Router>
  );
}

export default App;