import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav>
            <Link to="/" className={isActive('/')}>Dashboard</Link>
            <Link to="/employees" className={isActive('/employees')}>Employees</Link>
            <Link to="/add-employee" className={isActive('/add-employee')}>Add Employee</Link>
            <Link to="/attendance" className={isActive('/attendance')}>Attendance Log</Link>
            <Link to="/mark-attendance" className={isActive('/mark-attendance')}>Mark Attendance</Link>
        </nav>
    );
}

export default Navbar;
