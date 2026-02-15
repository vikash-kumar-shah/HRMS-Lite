import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import AttendanceMarking from './pages/AttendanceMarking';
import AttendanceLog from './pages/AttendanceLog';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/add-employee" element={<EmployeeForm />} />
          <Route path="/mark-attendance" element={<AttendanceMarking />} />
          <Route path="/attendance" element={<AttendanceLog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
